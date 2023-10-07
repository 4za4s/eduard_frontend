import React, { useState, useEffect } from 'react';
import { loadStripe, Stripe } from '@stripe/stripe-js';
import {
    Elements,
    useStripe,
    useElements,
    CardElement
} from '@stripe/react-stripe-js';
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
    const [errorMessage, setErrorMessage] = useState<string>('');

    useEffect(() => {
        if (isNaN(calculateTotalPrice(tokenNum))) {
            setErrorMessage('Please enter a valid number.');
        } else {
            setAmount(calculateTotalPrice(tokenNum) * 100);
            setErrorMessage('');
        }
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
            if (response.ok) {
                const data = await response.json();
                setClientSecret(data.clientSecret);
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

    const handlePayment = async () => {
        if (!stripe || !elements) {
            // Stripe.js has not loaded yet
            return;
        }

        try {
            await fetchClientSecret();

            console.log('check', clientSecret);

            if (clientSecret) {
                const result = await stripe.confirmCardPayment(clientSecret, {
                    payment_method: {
                        card: elements.getElement(CardElement) as any, // Use CardElement
                        billing_details: {
                            name: 'John Doe' // Replace with the cardholder's name
                        }
                    }
                });

                if (result.error) {
                    // Handle errors
                } else {
                    // Payment successful
                    setIsModalOpen(true);
                }
            } else {
                console.error('clientSecret is empty', clientSecret);
            }
        } catch (error) {
            console.log('Error loading up card');
            console.error(error);
        }
    };

    return (
        <div>
            <Button
                variant="contained"
                disabled={!!errorMessage || !amount}
                onClick={() => setIsModalOpen(true)}
            >
                Pay Now ${amount / 100}
            </Button>
            {errorMessage && <div className="error">{errorMessage}</div>}

            <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <Box sx={Modalstyle.Container}>
                    <div>
                        <div>Payment Amount: ${amount / 100}</div>
                        <div>
                            <label htmlFor="card-element">
                                Credit or debit card
                            </label>
                            <div></div>
                            <div></div>
                            <div id="card-element">
                                <CardElement />
                            </div>
                        </div>
                        <div>
                            <Button onClick={handlePayment} disabled={!stripe}>
                                Confirm Payment
                            </Button>
                        </div>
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
