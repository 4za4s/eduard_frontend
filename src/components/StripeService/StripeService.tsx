import React, { useState, useEffect } from 'react';
import {
    loadStripe,
    Stripe,
    PaymentIntent,
    StripeCardElement
} from '@stripe/stripe-js';
import { Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { stripePublishableApiKey } from '../../common/constants';

const stripePromise = loadStripe(stripePublishableApiKey);

const CheckoutForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [amount, setAmount] = useState<number>(0.01); // Set your desired amount
    const [clientSecret, setClientSecret] = useState<string>('');
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    useEffect(() => {
        // Fetch the PaymentIntent client secret from your backend
        const fetchClientSecret = async () => {
            try {
                const response = await fetch('/api/create-payment-intent/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ amount })
                });

                const data = await response.json();

                setClientSecret(data.clientSecret);
            } catch (error) {
                console.log('payment intent fetch failed');
                console.log(error);
            }
        };

        fetchClientSecret();
    }, [amount]);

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

            {isModalOpen && (
                <div>
                    <div>Payment Amount: ${amount / 100}</div>
                    <div>
                        <div id="card-element">
                            {/* A Stripe Element will be inserted here. */}
                        </div>
                    </div>
                    <button onClick={handlePayment}>Confirm Payment</button>
                </div>
            )}
        </div>
    );
};

export const StripePayment: React.FC = () => {
    return (
        <Elements stripe={stripePromise}>
            <CheckoutForm />
        </Elements>
    );
};
