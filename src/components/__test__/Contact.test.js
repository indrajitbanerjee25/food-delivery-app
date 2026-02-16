import { render, screen } from '@testing-library/react';
import Contact from '../Contact';
import '@testing-library/jest-dom';

describe('Describe test cases for contact us page', () => {
  it('Should load contact us componnt', () => {
    render(<Contact />);
    const heading = screen.getByRole('heading');
    expect(heading).toBeInTheDocument();
  });

  it('Should load button inside contact componnt', () => {
    render(<Contact />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('Should load input name inside contact componnt', () => {
    render(<Contact />);
    const inputName = screen.getByPlaceholderText('name');
    expect(inputName).toBeInTheDocument();
  });

  it('Should load 2 input box in contact componnt', () => {
    render(<Contact />);
    const inputBoxes = screen.getAllByRole('textbox');
    expect(inputBoxes.length).toBe(2);
  });
});
