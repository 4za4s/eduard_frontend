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
import './StripeService.css';
import { getEduard, setUserDetails } from '../../store/eduardSlice';
import { useSelector, useDispatch } from 'react-redux';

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
    const dispatch = useDispatch();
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

    const handleCheckout = async () => {
        if (!stripe) {
            return;
        }

        const quantity = tokenNum;

        // Create a checkout session
        const response = await fetch(
            'http://localhost:8000/api/stripe-checkout/',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ quantity })
            }
        );

        const session = await response.json();

        const result = await stripe.redirectToCheckout({
            sessionId: session.id
        });

        if (result.error) {
            console.error(result.error.message);
        } else {
            const ot_token = useSelector(getEduard).userDetails.OT_apiKey;

            const user_response = await fetch(
                'http://localhost:8000/api/profile/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({})
                }
            );

            const user_data = await user_response.json();
            console.log('credits', user_data.credits);
            dispatch(
                setUserDetails({
                    EduardCoin: user_data.credits,
                    OT_apiKey: ot_token
                })
            );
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
                <Box
                    sx={Modalstyle.Container}
                    justifyContent="center"
                    display="flex"
                    alignItems="center"
                    className="payment_modal"
                >
                    <div>
                        <div className="payment_text">
                            Payment Amount: ${amount / 100}
                        </div>
                        <div className="payment_button">
                            <Button
                                variant="contained"
                                onClick={handleCheckout}
                                disabled={!stripe}
                            >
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
    return (
        <Elements stripe={stripePromise}>
            <CheckoutForm
                tokenNum={tokenNum}
                calculateTotalPrice={calculateTotalPrice}
            />
        </Elements>
    );
};
