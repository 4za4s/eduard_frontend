import { GoogleLogin, GoogleLogout } from 'react-google-login';
import './Google-OAuth.css';
import { useDispatch } from 'react-redux';
import {
    setCredential,
    setTokenPrice,
    setUserDetails
} from '../../store/eduardSlice';
import { useNavigate } from 'react-router-dom';

const clientId =
    '721080389797-d3rntcgpl29i3cbc5dej6ar5fa7kpkkm.apps.googleusercontent.com';

export const Login: React.FC = (): React.JSX.Element => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSuccess = async (res: any) => {
        console.log('[Login Success] currentUser:', res.profileObj);
        console.log(res);

        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: res.profileObj.email })
        };

        const userData = await fetch(
            'http://localhost:8000/api/api-login',
            requestOptions
        )
            .then((response) => {
                if (response.ok) {
                    return response.json();
                }
            })
            .then((data) => {
                return data;
            });

        console.log(userData);

        const { tokenCount, apiKey } = userData;

        dispatch(setUserDetails({ tokenAmount: tokenCount, apiKey }));

        const pricingData = await fetch('http://localhost:8000/tokenPrice')
            .then((response) => {
                if (response.ok) {
                    return response.json();
                }
            })
            .then((data) => {
                return data;
            });

        const { price } = pricingData;

        dispatch(setTokenPrice(price));

        navigate('/map');
    };

    const onFailure = (res: any) => {
        console.log('[Login Failed] res:', res);
    };

    return (
        <div id="signInButton">
            <GoogleLogin
                clientId={clientId}
                buttonText="Sign in with Google"
                onSuccess={onSuccess}
                onFailure={onFailure}
                cookiePolicy={'single_host_origin'}
                isSignedIn={true}
            />
        </div>
    );
};

export const Logout: React.FC = (): React.JSX.Element => {
    const onSuccess = () => {
        alert('Logout made successfully');
        console.log('[Logout Success]:');
    };

    return (
        <div id="signOutButton">
            <GoogleLogout
                clientId={clientId}
                buttonText="Logout"
                onLogoutSuccess={onSuccess}
            />
        </div>
    );
};
