import { useEffect } from 'react';

const RestaurantMenu = () => {
  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const data = await fetch('');
    const json = await data.json();
    console.log(json);
  };

  return (
    <div className='menu'>
      <h1>Name of the Restaurant</h1>
      <h2>Menu</h2>
      <ul>
        <li>Biryani</li>
        <li>lassi</li>
      </ul>
    </div>
  );
};

export default RestaurantMenu;
