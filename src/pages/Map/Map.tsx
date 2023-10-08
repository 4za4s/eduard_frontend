import { useEffect, useState } from 'react';
import {
    AuthModal,
    SideBar,
    PurchaseModal,
    SettingModal,
    TopBar,
    MapLeaflet,
    HelpModal
} from '../../components';
import { useSelector, useDispatch } from 'react-redux';
import { getEduard, setTokenPrice } from '../../store/eduardSlice';
import { useNavigate } from 'react-router-dom';
import { Toolbar } from '@mui/material';
import { api } from '../../common/constants';
export interface IMapProps {
    isDemo?: boolean;
}

export const Map: React.FC<IMapProps> = ({
    isDemo = false
}: IMapProps): React.JSX.Element => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const token = useSelector(getEduard).credential.token;

    useEffect(() => {
        if (!isDemo && !token) {
            navigate('/demo');
        }
    });

    const setCoinPrice = async () => {
        const price_data = await api('token_price/', 'GET', undefined, {});
        const price = price_data.price / 100;
        dispatch(setTokenPrice(price));
    };

    setCoinPrice();

    const [loginModelOpen, setLoginModelOpen] = useState(false);
    const [settingModelOpen, setSettingModelOpen] = useState(false);
    const [purchaseModelOpen, setPurchaseModelOpen] = useState(false);
    const [sideBarOpen, setSideBarOpen] = useState(false);
    const [helpModelOpen, setHelpModelOpen] = useState(false);
    const [selectedArea, setSelectedArea] = useState(undefined);

    const {
        userDetails: { EduardCoin, OT_apiKey },
        coinPrice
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
                        currentKey={OT_apiKey ? OT_apiKey : ''}
                    />
                    <PurchaseModal
                        isOpen={purchaseModelOpen}
                        hide={() => {
                            setPurchaseModelOpen(false);
                        }}
                        coinPrice={coinPrice}
                    />
                </>
            )}

            <TopBar
                setLoginModelOpen={setLoginModelOpen}
                setSettingModelOpen={setSettingModelOpen}
                setPurchaseModelOpen={setPurchaseModelOpen}
                setSideBarOpen={setSideBarOpen}
                setHelpModelOpen={setHelpModelOpen}
                isSideBarOpen={sideBarOpen}
                isDemo={isDemo}
                EduardCoin={EduardCoin}
            />
            <SideBar sideBarOpen={sideBarOpen} selectedArea={selectedArea} />
            <Toolbar />
            <MapLeaflet
                isGeographic={sideBarOpen}
                setSelectedArea={setSelectedArea}
            />
            <HelpModal
                isOpen={helpModelOpen}
                hide={() => {
                    setHelpModelOpen(false);
                }}
                coinPrice={coinPrice}
            />
        </>
    );
};
