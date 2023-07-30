import { useSelector } from 'react-redux';
import { getEduard } from '../../store/eduardSlice';

export const Login: React.FC = (): React.JSX.Element => {
    const { test } = useSelector(getEduard);

    return (
        <>
            <h1>Login</h1>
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
        </>
    );
};
