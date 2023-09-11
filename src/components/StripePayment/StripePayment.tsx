import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CheckoutForm } from './CheckoutForm';

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(
    'pk_test_51Nom8LFp7jkXrIuBXfMJCRGTeaITqkLYCiEWNWXwjXnmHPf4hE3tzTj9zAl02srMrthpGmlCwn7WR243d2d4TChm00TqtnWOSS'
);

export const StripePayment: React.FC = (): React.JSX.Element => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const options = {
        // passing the client secret obtained from the server
        clientSecret:
            'sk_test_51Nom8LFp7jkXrIuBd6KnyQ6ucTxj7UcXtqStA2J5hgXbVxpKh2olGdAPyjCCmKXsQIyRGaOduWoHZ6AiaQVnsw8L00SQSvpbhF'
    };

    return (
        <div id="signInButton">
            <Elements stripe={stripePromise} options={options}>
                <CheckoutForm />
            </Elements>
        </div>
    );
};
