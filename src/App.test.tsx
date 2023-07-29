import { ShallowWrapper, shallow } from "enzyme";
import App from "./App";

describe("App.tsx", () => {
  it("should render App", () => {
    const wrapper: ShallowWrapper = shallow(<App />);
    expect(wrapper).toHaveLength(1);
  });
});
