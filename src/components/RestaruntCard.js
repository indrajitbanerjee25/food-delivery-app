const RestaruntCard = (props) => {
  const resData = props;

  const { name, city, area, totalRatingString, avgRating, cuisines } =
    resData?.resData?.data;
  return (
    <div className='m-4 p-4 w-[150] rounded-lg bg-gray-200 hover:bg-zinc-300'>
      <img
        className='rounded-lg'
        alt=''
        src='https://www.thespruceeats.com/thmb/oIaxLSj0xxAbD39jykKk3XsFo9s=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/SES-chicken-biryani-recipe-7367850-hero-A-ed211926bb0e4ca1be510695c15ce111.jpg'
      />
      <h3 className='font-bold py-4 text-lg'>{name}</h3>
      <h4>{area}</h4>
      <h4>{avgRating}</h4>
      <h4>{city}</h4>
      <h4>{cuisines.join(', ')}</h4>
    </div>
  );
};

export const withPromotedLabel = (RestaruntCard) => {
  return (props) => {
    return (
      <div>
        <label className='absolute bg-black text-white m-1 p-1 rounded-lg'>
          Promoted
        </label>
        <RestaruntCard {...props} />
      </div>
    );
  };
};
export default RestaruntCard;
