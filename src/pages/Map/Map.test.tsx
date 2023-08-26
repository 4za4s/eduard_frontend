import { shallow } from 'enzyme';
import { Map } from './Map';

describe('Map.tsx', () => {
    let element;
    it('should render Map page', () => {
        element = shallow(<Map />);
        expect(element).toHaveLength(1);
    });

    it('should render with the correct text', () => {
        element = shallow(<Map />);
        expect(element.text()).toEqual('Home');
    });
});
