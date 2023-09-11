import { GoogleLogin, GoogleLogout } from 'react-google-login';
import './Google-OAuth.css';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../../store/eduardSlice';
import { useNavigate } from 'react-router-dom';

const clientId =
    '721080389797-d3rntcgpl29i3cbc5dej6ar5fa7kpkkm.apps.googleusercontent.com';

export const Login: React.FC = (): React.JSX.Element => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSuccess = async (res: any) => {
        console.log('[Login Success]');
        console.log(res);

        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: res.tokenId })
        };

        const userData = await fetch(
            'http://127.0.0.1:8000/api/api-login',
            requestOptions
        )
            .then((response) => {
                console.log(response);
                if (response.ok) {
                    return response.json();
                }
            })
            .then((data) => {
                return data;
            });

        console.log(userData);

        const {} = userData;

        dispatch(setUserDetails({}));

        navigate('/map');
    };

    const onFailure = (res: any) => {
        console.log('[Login Failed]');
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
                clientId={clientId}
                buttonText="Logout"
                onLogoutSuccess={onSuccess}
            />
        </div>
    );
};
