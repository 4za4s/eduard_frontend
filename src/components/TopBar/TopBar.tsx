import { useNavigate } from 'react-router-dom';

export const TopBar: React.FC = (): React.JSX.Element => {
    const navigate = useNavigate();
    return (
        <div className="topnav">
            <a
                type="button"
                onClick={() => {
                    console.log('go to home page');
                    navigate('/');
                }}
            >
                Home
            </a>
            <a
                className="user_management"
                type="button"
                onClick={() => {
                    console.log('go to login page');
                    navigate('/login');
                }}
            >
                Login
            </a>
            <a type="button" className="user_management">
                Account
            </a>
            <a type="button" className="user_management">
                Payment
            </a>
        </div>
    );
};
