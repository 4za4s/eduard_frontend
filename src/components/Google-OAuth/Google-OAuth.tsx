import { GoogleLogin, GoogleLogout } from 'react-google-login';
import './Google-OAuth.css';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../../store/eduardSlice';
import { useNavigate } from 'react-router-dom';
import { GoogleClientId } from '../../common/constants';

export const Login: React.FC = (): React.JSX.Element => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSuccess = async (res: any) => {
        console.log('[Login Success]');
        console.log(res);

        const requestOptions = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
                // 'Access-Control-Allow-Origin': '*',
                // 'Access-Control-Allow-Methods': 'POST',
                // 'Access-Control-Allow-Headers': 'Content-Type, Authorization'
            },
            body: JSON.stringify({ token: res.tokenId })
        };

        const response = await fetch(
            'http://127.0.0.1:8000/api/api-login/',
            requestOptions
        );

        let { token } = await response.json();

        console.log(token);

        dispatch(setUserDetails({ token }));

        navigate('/map');
    };

    const onFailure = (res: any) => {
        console.log('[Login Failed]');
    };

    return (
        <div id="signInButton">
            <GoogleLogin
                clientId={GoogleClientId}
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
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSuccess = () => {
        console.log('[Logout Success]');
        dispatch(
            setUserDetails({ tokenAmount: undefined, OTapiKey: undefined })
        );
        navigate('/');
    };

    return (
        <div id="signOutButton">
            <GoogleLogout
                clientId={GoogleClientId}
                buttonText="Logout"
                onLogoutSuccess={onSuccess}
            />
        </div>
    );
};
