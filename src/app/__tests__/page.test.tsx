import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from '../page';

describe('Home page counter', () => {
  it('renders a "+3" button next to the "+" button and does NOT render a "+2" button', () => {
    render(<Home />);

    const plus = screen.getByRole('button', { name: '+' });
    const plusThree = screen.getByRole('button', { name: '+3' });

    expect(plus).toBeInTheDocument();
    expect(plusThree).toBeInTheDocument();
    expect(plus.compareDocumentPosition(plusThree) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(plus.parentElement).toBe(plusThree.parentElement);

    expect(screen.queryByRole('button', { name: '+2' })).not.toBeInTheDocument();
  });

  it('increments the counter by exactly 3 when "+3" is clicked', async () => {
    const user = userEvent.setup();
    render(<Home />);

    const counter = screen.getByLabelText('counter value');
    const plusThree = screen.getByRole('button', { name: '+3' });

    expect(counter).toHaveTextContent('0');

    await user.click(plusThree);
    expect(counter).toHaveTextContent('3');

    await user.click(plusThree);
    expect(counter).toHaveTextContent('6');
  });

  it('renders the "+3" button with a visibly green background', () => {
    render(<Home />);

    const plusThree = screen.getByRole('button', { name: '+3' });
    const bg = plusThree.style.backgroundColor;

    const normalize = (s: string) => s.replace(/\s+/g, '').toLowerCase();
    const normalized = normalize(bg);

    expect(normalized).toMatch(/^(#22c55e|rgb\(34,197,94\))$/);
  });

  it('increments the counter by exactly 1 when "+" is clicked', async () => {
    const user = userEvent.setup();
    render(<Home />);

    const counter = screen.getByLabelText('counter value');
    const plus = screen.getByRole('button', { name: '+' });

    expect(counter).toHaveTextContent('0');

    await user.click(plus);
    expect(counter).toHaveTextContent('1');
  });
});
