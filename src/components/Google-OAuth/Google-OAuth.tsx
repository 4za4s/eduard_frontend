import { GoogleLogin, GoogleLogout } from 'react-google-login';
import './Google-OAuth.css';
import { useDispatch } from 'react-redux';
import { setCredential, setUserDetails } from '../../store/eduardSlice';
import { useNavigate } from 'react-router-dom';
import { GoogleClientId, api } from '../../common/constants';

export const Login: React.FC = (): React.JSX.Element => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSuccess = async (res: any) => {
        console.log('[Login Success]');
        console.log(res);

        let { token } = await api('api-login', { token: res.tokenId });

        dispatch(setCredential({ token }));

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
        dispatch(setCredential({ token: undefined }));
        api('api-logout');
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
