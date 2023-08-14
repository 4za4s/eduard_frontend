import Enzyme from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import { initialState } from './src/store/eduardSlice';

Enzyme.configure({ adapter: new Adapter() });

export const dispatchMock = jest.fn();

jest.mock('react-redux', () => ({
    useSelector: () => {
        return initialState;
    },
    useDispatch: dispatchMock
}));
