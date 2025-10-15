import React from "react";

const Home = () => {
  return (
    <div className="text-center">
      <img
        src="hotel.jpg"
        alt="Luxury Hotel"
        className="mx-auto rounded-2xl shadow-lg w-full max-w-4xl h-80 object-cover"
      />
      <h2 className="text-3xl font-bold mt-6 text-indigo-700">
        Welcome to Hotel Haven 🏨
      </h2>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Discover luxury, comfort, and relaxation all in one place. Enjoy your
        perfect stay with premium facilities and world-class hospitality.
      </p>
      <button className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
        Explore Hotels
      </button>
    </div>
  );
};

export default Home;
