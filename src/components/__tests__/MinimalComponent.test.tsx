import { render } from '@testing-library/react';

describe('MinimalComponent', () => {
  it('renders with deterministic classNames', () => {
    const Test = () => <div className="test-class">Hello</div>;
    const { container } = render(<Test />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
