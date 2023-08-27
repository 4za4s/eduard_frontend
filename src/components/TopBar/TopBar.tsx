import { useNavigate } from 'react-router-dom';
import { AppBar, Button, Toolbar, Typography } from '@mui/material';
import { useGoogleLogout } from 'react-google-login';
export interface TopBarProps {
    setLoginModelOpen: any;
    setSettingModelOpen: any;
    setPurchaseModelOpen: any;
    isDemo: boolean;
    tokenAmount?: number;
    clientId?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
    setLoginModelOpen,
    setSettingModelOpen,
    setPurchaseModelOpen,
    isDemo,
    tokenAmount,
    clientId = ''
}: TopBarProps): React.JSX.Element => {
    const logOut = useGoogleLogout({ clientId });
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
                                logOut;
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
