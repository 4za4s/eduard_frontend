import { useNavigate } from 'react-router-dom';
import { AppBar, Button, Toolbar, Typography, IconButton } from '@mui/material';
import { HelpOutline as HelpIcon } from '@mui/icons-material';
import { useGoogleLogout } from 'react-google-login';
import { GoogleClientId, api } from '../../common/constants';
import { useSelector, useDispatch } from 'react-redux';
import {
    getEduard,
    setCredential,
    setUserDetails
} from '../../store/eduardSlice';

export interface TopBarProps {
    setLoginModelOpen: any;
    setSettingModelOpen: any;
    setPurchaseModelOpen: any;
    setSideBarOpen: any;
    setHelpModelOpen: any;
    isSideBarOpen: boolean;
    isDemo: boolean;
    EduardCoin?: number;
}

export const TopBar: React.FC<TopBarProps> = ({
    setLoginModelOpen,
    setSettingModelOpen,
    setPurchaseModelOpen,
    setSideBarOpen,
    setHelpModelOpen,
    isSideBarOpen,
    isDemo,
    EduardCoin
}: TopBarProps): React.JSX.Element => {
    const token = useSelector(getEduard).credential.token;
    const dispatch = useDispatch();

    const { signOut } = useGoogleLogout({
        clientId: GoogleClientId,
        onLogoutSuccess: () => {
            api('api-logout/', 'POST', token, {});
            dispatch(
                setUserDetails({ EduardCoin: undefined, OT_apiKey: undefined })
            );
            dispatch(setCredential({ token: undefined }));
            navigate('/demo');
        },
        onFailure: () => {
            console.log('[Logout Failed]');
        }
    });
    const navigate = useNavigate();

    return (
        <AppBar
            position="fixed"
            sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
        >
            <Toolbar>
                <img src="../../eduardicon.png" width="40" height="40" />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <Typography
                    variant="h6"
                    component="div"
                    sx={{ flexGrow: 1 }}
                    children={
                        isDemo ? 'Demo Account' : `Token Amount: ${EduardCoin}`
                    }
                />
                <IconButton
                    color="inherit"
                    onClick={() => {
                        setHelpModelOpen(true);
                    }}
                >
                    <HelpIcon />
                </IconButton>
                {isDemo ? (
                    <Button
                        color="inherit"
                        onClick={() => {
                            setLoginModelOpen(true);
                        }}
                    >
                        Login
                    </Button>
                ) : (
                    <>
                        <Button
                            color="inherit"
                            onClick={() => {
                                signOut();
                                navigate('./demo');
                            }}
                        >
                            Logout
                        </Button>
                        <Button
                            color="inherit"
                            onClick={() => {
                                setPurchaseModelOpen(true);
                            }}
                        >
                            Purchase
                        </Button>
                        <Button
                            color="inherit"
                            onClick={() => {
                                setSettingModelOpen(true);
                            }}
                        >
                            Settings
                        </Button>
                    </>
                )}
                {/* <Button
                    color="inherit"
                    onClick={() => {
                        setSideBarOpen(!isSideBarOpen);
                    }}
                >
                    Edit
                </Button> */}
            </Toolbar>
        </AppBar>
    );
};
