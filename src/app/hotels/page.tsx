import React from "react";

const Hotels = () => {
  const hotelData = [
    {
      name: "Sunrise Resort",
      location: "Maldives",
      img: "sunrise.jpg",
      price: "$250 / night",
    },
    {
      name: "Mountain Escape",
      location: "Switzerland",
      img: "mountain.jpg",
      price: "$180 / night",
    },
    {
      name: "City View Inn",
      location: "New York",
      img: "hotels.jpg",
      price: "$200 / night",
    },
    {
      name: "Desert Palace",
      location: "Dubai",
      img: "desert.jpg",
      price: "$300 / night",
    },
  ];

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">
        Featured Hotels
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {hotelData.map((hotel, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={hotel.img}
              alt={hotel.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-indigo-700">
                {hotel.name}
              </h3>
              <p className="text-gray-600">{hotel.location}</p>
              <p className="mt-2 font-bold text-gray-800">{hotel.price}</p>
              <button className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;
