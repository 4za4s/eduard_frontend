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
        // Call api with the tokenId from google
        const { token } = await api('api-login/', 'POST', undefined, {
            token: res.tokenId
        }).then((res: Response) => res.json());

        // If token is returned from backend get profile details
        if (token) {
            const { credits, ot_token } = await api(
                'profile/',
                'GET',
                token,
                {}
            ).then((res: Response) => res.json());

            // Store the details on the page
            dispatch(
                setCredential({
                    Name: res.profileObj.name,
                    Image: res.profileObj.imageUrl,
                    token
                })
            );
            dispatch(
                setUserDetails({ EduardCoin: credits, OT_apiKey: ot_token })
            );
            // Navigate to the map page
            navigate('/map');
        } else {
            // Login fail navigate to demo page
            navigate('/demo');
        }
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
        dispatch(
            setUserDetails({ EduardCoin: undefined, OT_apiKey: undefined })
        );
        dispatch(setCredential({ token: undefined }));
        api('api-logout/', 'POST', undefined, {});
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
