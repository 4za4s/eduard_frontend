import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(
    'pk_test_51Nom8LFp7jkXrIuBXfMJCRGTeaITqkLYCiEWNWXwjXnmHPf4hE3tzTj9zAl02srMrthpGmlCwn7WR243d2d4TChm00TqtnWOSS'
);

export default function StripePayment() {
    const options = {
        // passing the client secret obtained from the server
        clientSecret:
            'sk_test_51Nom8LFp7jkXrIuBd6KnyQ6ucTxj7UcXtqStA2J5hgXbVxpKh2olGdAPyjCCmKXsQIyRGaOduWoHZ6AiaQVnsw8L00SQSvpbhF'
    };

    return (
        <Elements stripe={stripePromise} options={options}>
            <CheckoutForm />
        </Elements>
    );
}
