const Card = ({ resData, bgcolor }) => {
  const image = `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400,h_300,c_fill/${resData.cloudinaryImageId}`;

  return (
    <div
      className="w-64 rounded-2xl text-center hover:border cursor-pointer overflow-hidden shadow-sm flex flex-col"
      style={{ backgroundColor: bgcolor }}
    >
      {/* Fixed image box */}
      <div className="w-full h-40">
        <img
          className="w-full h-full object-cover"
          src={image}
          alt={resData?.name || "restaurant"}
          loading="lazy"
        />
      </div>

      {/* Text area pinned nicely */}
      <div className="p-3 flex flex-col gap-1">
        <h3 className="text-lg font-bold line-clamp-1">{resData.name}</h3>
        <h4 className="text-sm text-gray-700 line-clamp-1">{resData.areaName}</h4>

        <div className="flex justify-between text-sm mt-1">
          <span>⭐ {resData.avgRating}</span>
          <span>{resData.costforTwoMessage}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;
