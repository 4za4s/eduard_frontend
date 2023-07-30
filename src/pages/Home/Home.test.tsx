import { shallow } from 'enzyme';
import { Home } from './Home';

describe('Home.tsx', () => {
    let element;
    it('should render Home page', () => {
        element = shallow(<Home />);
        expect(element).toHaveLength(1);
    });

    it('should render with the correct text', () => {
        element = shallow(<Home />);
        expect(element.text()).toEqual('Home');
    });
});
