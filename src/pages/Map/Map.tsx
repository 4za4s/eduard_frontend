import { useState } from 'react';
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
import { Navigate } from 'react-router-dom';
import { Toolbar } from '@mui/material';
import { api } from '../../common/constants';
export interface IMapProps {
    isDemo: boolean;
}

export const Map: React.FC<IMapProps> = ({
    isDemo
}: IMapProps): React.JSX.Element => {
    const dispatch = useDispatch();
    const token = useSelector(getEduard).credential.token;
    const [reliefMap, setReliefMap] = useState(
        useSelector(getEduard).reliefMap
    );

    const setCoinPrice = async (price: Number) => {
        if (price == 0) {
            const price_data = await api(
                'token_price/',
                'GET',
                undefined,
                {}
            ).then((res: Response) => res.json());
            const price = price_data.price / 100;
            dispatch(setTokenPrice(price));
        }
    };

    const [loginModelOpen, setLoginModelOpen] = useState(false);
    const [settingModelOpen, setSettingModelOpen] = useState(false);
    const [purchaseModelOpen, setPurchaseModelOpen] = useState(false);
    const [sideBarOpen, setSideBarOpen] = useState(true);
    const [helpModelOpen, setHelpModelOpen] = useState(false);
    const [selectedArea, setSelectedArea] = useState(undefined);

    setCoinPrice(useSelector(getEduard).coinPrice);

    const {
        userDetails: { EduardCoin, OT_apiKey },
        coinPrice
    } = useSelector(getEduard);

    return !isDemo && !token ? (
        <Navigate to="/demo" />
    ) : (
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
            <Toolbar />
            <div
                style={{
                    display: 'flex',
                    flexFlow: 'column-wrap'
                }}
            >
                {reliefMap ? (
                    <div
                        style={{
                            flex: 1,
                            display: 'flex',
                            backgroundColor: 'lightgray',
                            height: '88vh',
                            justifyContent: 'center'
                        }}
                    >
                        <img
                            src={reliefMap}
                            style={{
                                marginLeft: 'auto',
                                marginRight: 'auto',
                                height: '88vh'
                            }}
                        />
                    </div>
                ) : (
                    <MapLeaflet
                        isDemo={isDemo}
                        isGeographic={sideBarOpen}
                        setSelectedArea={setSelectedArea}
                    />
                )}
                <SideBar
                    sideBarOpen={sideBarOpen}
                    selectedArea={selectedArea}
                    addReliefMap={(reliefMap: string) => {
                        setReliefMap(reliefMap);
                    }}
                    mapUrl={reliefMap}
                />
            </div>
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
