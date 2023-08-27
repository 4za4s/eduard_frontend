import { useEffect, useState } from 'react';
import {
    AuthModal,
    EduardSideBar,
    PurchaseModal,
    SettingModal,
    TopBar
} from '../../components';
import { useSelector } from 'react-redux';
import { getEduard } from '../../store/eduardSlice';
import { useLocation, useRoutes } from 'react-router-dom';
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

    const [loginModelOpen, setLoginModelOpen] = useState(false);
    const [settingModelOpen, setSettingModelOpen] = useState(false);
    const [purchaseModelOpen, setPurchaseModelOpen] = useState(false);

    const {
        credential: { googleId },
        userDetails: { tokenAmount, apiKey },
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
                        currentKey={apiKey}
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
                isDemo={isDemo}
                tokenAmount={tokenAmount}
                clientId={googleId}
            />
            <div
                style={{
                    display: 'flex',
                    direction: 'rtl'
                }}
            >
                <EduardSideBar onSubmit={console.log('submit')} />
                <main>
                    {isDemo && <h1>DMEO</h1>}
                    <p>PAGE CONTENT</p>
                </main>
            </div>
        </>
    );
};
