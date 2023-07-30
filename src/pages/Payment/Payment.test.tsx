import { shallow } from 'enzyme';
import { Payment } from './Payment';

describe('Payment.tsx', () => {
    let element;
    it('should render Payment page', () => {
        element = shallow(<Payment />);
        expect(element).toHaveLength(1);
    });

    it('should render with the correct text', () => {
        element = shallow(<Payment />);
        expect(element.text()).toEqual('Payment');
    });
});
