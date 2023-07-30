import { shallow } from 'enzyme';
import { Login } from './Login';

describe('Login.tsx', () => {
    let element;
    it('should render Login page', () => {
        element = shallow(<Login />);
        expect(element).toHaveLength(1);
    });

    it('should render with the correct text', () => {
        element = shallow(<Login />);
        expect(element.text()).toEqual('Login');
    });
});
