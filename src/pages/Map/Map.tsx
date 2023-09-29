import { useEffect, useState } from 'react';
import {
    AuthModal,
    SideBar,
    PurchaseModal,
    SettingModal,
    TopBar,
    MapLeaflet
} from '../../components';
import { useDispatch, useSelector } from 'react-redux';
import { getEduard } from '../../store/eduardSlice';
import { useLocation, useNavigate, useRoutes } from 'react-router-dom';
import { gapi } from 'gapi-script';
export interface IMapProps {
    isDemo?: boolean;
}

export const Map: React.FC<IMapProps> = ({
    isDemo = false
}: IMapProps): React.JSX.Element => {
    /**
     * LOGIN LOGIC FROM MAP
     * IF demo, render demo page with no accounts
     * IF not demo, if creds are undefined, send to demo page
     * Send API to backend, if credientials are wrong, send to demo page
     * If the credientials are correct, populate the page
     */
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const token = useSelector(getEduard).credential.token;

    useEffect(() => {
        if (!isDemo && !token) {
            navigate('/demo');
        }
    });

    const [loginModelOpen, setLoginModelOpen] = useState(false);
    const [settingModelOpen, setSettingModelOpen] = useState(false);
    const [purchaseModelOpen, setPurchaseModelOpen] = useState(false);
    const [sideBarOpen, setSideBarOpen] = useState(false);

    const {
        userDetails: { EduardCoin, OTapiKey },
        tokenPrice
    } = useSelector(getEduard);

    return (
        <>
            {isDemo ? (
                <AuthModal
                    isOpen={loginModelOpen}
                    hide={() => {
                        setLoginModelOpen(false);
                    }}
                />
            ) : (
                <>
                    <SettingModal
                        isOpen={settingModelOpen}
                        hide={() => {
                            setSettingModelOpen(false);
                        }}
                        currentKey={OTapiKey ? OTapiKey : ''}
                    />
                    <PurchaseModal
                        isOpen={purchaseModelOpen}
                        hide={() => {
                            setPurchaseModelOpen(false);
                        }}
                        tokenPrice={tokenPrice}
                    />
                </>
            )}

            <TopBar
                setLoginModelOpen={setLoginModelOpen}
                setSettingModelOpen={setSettingModelOpen}
                setPurchaseModelOpen={setPurchaseModelOpen}
                setSideBarOpen={setSideBarOpen}
                isSideBarOpen={sideBarOpen}
                isDemo={isDemo}
                EduardCoin={EduardCoin}
            />
            <SideBar sideBarOpen={sideBarOpen} />
        </>
    );
};
