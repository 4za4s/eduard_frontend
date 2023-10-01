import React, { useState, useEffect } from 'react';
import { loadStripe, Stripe } from '@stripe/stripe-js';
import { Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { Modalstyle, stripePublishableApiKey } from '../../common/constants';
import { Modal, Box, Button } from '@mui/material';

const stripePromise = loadStripe(stripePublishableApiKey);

export interface StripePaymentProps {
    tokenNum: string;
    calculateTotalPrice: (num: string) => number;
}

const CheckoutForm = ({
    tokenNum,
    calculateTotalPrice
}: StripePaymentProps) => {
    const stripe = useStripe();
    const elements = useElements();
    const [amount, setAmount] = useState<number>(50); // Set your desired amount
    const [clientSecret, setClientSecret] = useState<string>('');
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    useEffect(() => {
        // Calculate the amount whenever tokenNum changes
        setAmount(calculateTotalPrice(tokenNum) * 100);
    }, [tokenNum, calculateTotalPrice]);

    // Fetch the PaymentIntent client secret from your backend
    const fetchClientSecret = async () => {
        try {
            //const response = await api('create-payment-intent', { amount });

            const response = await fetch(
                'http://localhost:8000/api/create-payment-intent/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ amount })
                }
            );

            // Check if the response status code is 200
            if (response.status === 200) {
                const data = await response.json();
                setClientSecret(data.clientSecret);
                console.log(
                    'payment intent fetch successful',
                    data.clientSecret
                );
            } else {
                console.error(
                    `Stripe API request failed with status code: ${response.status}`
                );
            }
        } catch (error) {
            console.log('payment intent fetch failed');
            console.log(error);
        }
    };

    //fetchClientSecret();

    const handlePayment = async () => {
        if (!stripe || !elements) {
            // Stripe.js has not loaded yet
            return;
        }

        try {
            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement('card')
                }
            });

            if (result.error) {
                // Handle errors
            } else {
                // Payment successful
            }
        } catch (error) {
            // Handle errors
        }
    };

    return (
        <div>
            <button onClick={() => setIsModalOpen(true)}>Pay Now</button>

            <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <Box sx={Modalstyle}>
                    <div>
                        <div>Payment Amount: ${amount * 100}</div>
                        <div>
                            <div id="card-element">
                                {/* A Stripe Element will be inserted here. */}
                            </div>
                        </div>
                        <button onClick={handlePayment}>Confirm Payment</button>
                    </div>
                </Box>
            </Modal>
        </div>
    );
};

export const StripePayment = ({
    tokenNum,
    calculateTotalPrice
}: StripePaymentProps) => {
    console.log('lol');
    return (
        <Elements stripe={stripePromise}>
            <CheckoutForm
                tokenNum={tokenNum}
                calculateTotalPrice={calculateTotalPrice}
            />
        </Elements>
    );
};
