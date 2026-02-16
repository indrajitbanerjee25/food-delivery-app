import { React, Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import About from './components/About';
import Contact from './components/Contact';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';
//import Grocery from './components/Grocery';

// Chunking
//Code spliting
//Dynamic binding
//Lazy loadin
//on demand loading
//dynamic import

const Grocery = lazy(() => import('./components/Grocery'));

const AppLayout = () => {
  return (
    <Provider store={appStore}>
      <div>
        <Header />
        <Outlet />
      </div>
    </Provider>
  );
};

const appRoute = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <Body />,
      },
      {
        path: '/aboutus',
        element: <About />,
      },
      {
        path: '/contactus',
        element: <Contact />,
      },
      {
        path: '/grocery',
        element: (
          <Suspense>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: '/restaurants',
        element: <RestaurantMenu />,
      },
    ],
    errorElement: <Error />,
  },
]);
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<RouterProvider router={appRoute} />);
