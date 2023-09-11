import { useNavigate } from 'react-router-dom';
import { AppBar, Button, Toolbar, Typography } from '@mui/material';
import { useGoogleLogout } from 'react-google-login';
import { GoogleClientId } from '../../common/constants';

export interface TopBarProps {
    setLoginModelOpen: any;
    setSettingModelOpen: any;
    setPurchaseModelOpen: any;
    isDemo: boolean;
    tokenAmount?: number;
}

export const TopBar: React.FC<TopBarProps> = ({
    setLoginModelOpen,
    setSettingModelOpen,
    setPurchaseModelOpen,
    isDemo,
    tokenAmount
}: TopBarProps): React.JSX.Element => {
    const { signOut } = useGoogleLogout({
        clientId: GoogleClientId,
        onLogoutSuccess: () => {
            console.log('[Logout Success]:');
        },
        onFailure: () => {
            console.log('[Logout Failed]:');
        }
    });
    const navigate = useNavigate();

    return (
        <AppBar position="static">
            <Toolbar>
                <img src="../../eduardicon.png" width="40" height="40" />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <Typography
                    variant="h6"
                    component="div"
                    sx={{ flexGrow: 1 }}
                    children={
                        isDemo ? 'Demo Account' : `Token Amount: ${tokenAmount}`
                    }
                />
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
            </Toolbar>
        </AppBar>
    );
};
