import { useState } from 'react';
import { LOGO_URL } from '../utils/constants';
import { Link } from 'react-router';
//import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';
import { useSelector } from 'react-redux';

const Header = () => {
  const [useLogin, setUseLogIn] = useState('Login');
  const onLineStatus = useOnlineStatus();
  // Subscribing to the store using selector

  const cartItems = useSelector((store) => store.cart.item);
  //console.log('cartItems', cartItems);

  return (
    <div className='flex justify-between bg-pink-100 shadow-sm mb-2'>
      <div className='logo-container'>
        <img className='w-20' src={LOGO_URL} />
      </div>
      <div className='flex items-center'>
        <ul className='flex p-4 m-4'>
          <li className='px-2'>
            Online Status: {onLineStatus ? '✅ Online' : '❌ Offline'}
          </li>
          <li className='px-2'>
            <Link to='/'> Home</Link>
          </li>
          <li className='px-2'>
            <Link to='/aboutus'>About us</Link>
          </li>
          <li className='px-2'>
            <Link to='/contactus'>Contact us</Link>
          </li>
          <li className='px-3'>
            <Link to='/grocery'>Grocery</Link>
          </li>
          <li className='px-4 font-bold text-xl'>
            Cart - ({cartItems.length} items)
          </li>
          <button
            className='login'
            onClick={() => {
              useLogin === 'Login'
                ? setUseLogIn('Logout')
                : setUseLogIn('Login');
            }}
          >
            {useLogin}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
