import { Link, useNavigate } from 'react-router-dom';
import { getEduard, setTest } from '../../store/eduardSlice';
import { useSelector, useDispatch } from 'react-redux';
import { AuthModal, useModal } from '../../components/Auth-Modal';
import { Logout } from '../../components/Google-OAuth/Google-OAuth';

export const Home: React.FC = (): React.JSX.Element => {
    const { test } = useSelector(getEduard);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isOpen, toggle } = useModal();

    function isLoggedIn() {
        return document.cookie.includes('id_token');
    }

    return (
        <>
            {<AuthModal isOpen={isOpen} hide={toggle} />}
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
                {isLoggedIn() ? (
                    <a>
                        <Logout />
                    </a>
                ) : (
                    <a
                        className="user_management"
                        type="button"
                        onClick={() => {
                            toggle();
                        }}
                    >
                        Login
                    </a>
                )}
                <a type="button" className="user_management">
                    Account
                </a>
            </div>
            <Link to={'/login'}>test</Link>
            <h1>Home</h1>
            <div>
                <button
                    type="button"
                    onClick={() => {
                        console.log(test);
                    }}
                >
                    Check Store Value
                </button>
            </div>
            <div>
                <button
                    type="button"
                    onClick={() => {
                        dispatch(setTest(test + 1));
                    }}
                >
                    Change Store Value
                </button>
            </div>
            <div>
                <button
                    type="button"
                    onClick={() => {
                        console.log('jumping to login');
                        navigate('/login');
                    }}
                >
                    jump to login
                </button>
            </div>
        </>
    );
};
