import { EduardSideBar, TopBar, StripePayment } from '../../components';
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

    return (
        <>
            <TopBar />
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
