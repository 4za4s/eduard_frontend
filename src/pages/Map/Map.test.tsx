import { shallow } from 'enzyme';
import { Map } from './Map';

describe('Map.tsx', () => {
    let element;
    it('should render Map page', () => {
        element = shallow(<Map isDemo={false} />);
        expect(element).toHaveLength(1);
    });

    it('should render with the correct text', () => {
        element = shallow(<Map isDemo={false} />);
        expect(element.text()).toEqual('Home');
    });
});
