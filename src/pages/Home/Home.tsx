import { Link, useNavigate } from 'react-router-dom';
import { getEduard, setTest } from '../../store/eduardSlice';
import { useSelector, useDispatch } from 'react-redux';

export const Home: React.FC = (): React.JSX.Element => {
    const { test } = useSelector(getEduard);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <>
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
