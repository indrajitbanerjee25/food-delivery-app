import { fireEvent, render, screen } from '@testing-library/react';
import Header from '../Header';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import appStore from '../../utils/appStore';
import '@testing-library/jest-dom';

// ✅ v7: use MemoryRouter from "react-router"
import { MemoryRouter } from 'react-router';

it('Should render header component with Login button', () => {
  render(
    <Provider store={appStore}>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </Provider>
  );

  const logInButton = screen.getByRole('button', { name: 'Login' });
  //const logInButton = screen.getByText('Login');
  expect(logInButton).toBeInTheDocument();
});

it('Should render header component with cart item 0', () => {
  render(
    <Provider store={appStore}>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </Provider>
  );

  const cartItem = screen.getByText('Cart - (0 items)');
  expect(cartItem).toBeInTheDocument();
});

it('Should render header component with cart', () => {
  render(
    <Provider store={appStore}>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </Provider>
  );

  const cartItem = screen.getByText(/Cart/);
  expect(cartItem).toBeInTheDocument();
});

it('Should logout button into Login button on click', () => {
  render(
    <Provider store={appStore}>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </Provider>
  );

  const logInButton = screen.getByRole('button', { name: 'Login' });
  fireEvent.click(logInButton);
  const logOutButton = screen.getByRole('button', { name: 'Logout' });
  expect(logOutButton).toBeInTheDocument();
});
