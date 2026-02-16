import RestaruntCard, { withPromotedLabel } from './RestaruntCard';
import { useEffect, useState } from 'react';
import resList from '../utils/mockData';
import Shimmer from './Shimmer';
import useOnlineStatus from '../utils/useOnlineStatus';

const Body = () => {
  const [listOfResturent, setListOfResturent] = useState(resList);
  const [serchText, setSearchText] = useState('');

  const [filterListOfResturent, setfilterListOfResturent] = useState(resList);
  const onLineStatus = useOnlineStatus();
  const RestaruntCardPromoted = withPromotedLabel(RestaruntCard);

  // useEffect(() => {
  //   fetchData();
  // }, []);

  // const fetchData = async () => {
  //   const data = await fetch(
  //     'https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.6344704&lng=88.4197886&collection=80479&tags=&sortBy=&filters=&type=rcv2&offset=0&page_type=null'
  //   );

  //   const json = data.json();
  // };
  // // one approach ... conditional rendering
  // if (listOfResturent.length === 0) {
  //   return <div>Loading.......</div>;
  // }
  // //Shimmer UI or Dummy card concept

  // if (listOfResturent.length === 0) {
  //   return <Shimmer />;
  // }

  if (onLineStatus === false)
    return (
      <div>
        <h1>
          Looks like you are Offline. Please check your internet connection
        </h1>
      </div>
    );
  return listOfResturent.length === 0 ? (
    <Shimmer />
  ) : (
    <div className='body'>
      <div className='filter flex'>
        <div className='search m-4 p-4'>
          <input
            type='text'
            className='border border-solid border-black m-3'
            value={serchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          ></input>
          <button
            className='rounded-lg p-2 bg-green-300'
            onClick={() => {
              const filteredResto = listOfResturent.filter((res) =>
                res.data.name
                  .toLocaleLowerCase()
                  .includes(serchText.toLocaleLowerCase())
              );
              setfilterListOfResturent(filteredResto);
            }}
          >
            Search
          </button>
        </div>
        <div className='search m-4 p-4 flex items-center'>
          <button
            className='rounded-lg p-2 bg-orange-100'
            onClick={() => {
              const filteList = listOfResturent.filter(
                (res) => res.data.avgRating > 4
              );
              setListOfResturent(filteList);
            }}
          >
            Top rated Resturant
          </button>
        </div>
      </div>
      <div className='flex flex-wrap'>
        {filterListOfResturent.map((resturent) =>
          resturent.data.promated ? (
            <RestaruntCardPromoted
              key={resturent.data.id}
              resData={resturent}
            />
          ) : (
            <RestaruntCard key={resturent.data.id} resData={resturent} />
          )
        )}
      </div>
    </div>
  );
};

export default Body;
