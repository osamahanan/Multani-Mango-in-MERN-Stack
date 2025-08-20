import React, { useState, useEffect } from "react";
import axios from "axios";

const ProductPage = () => {
  const [mangoes, setMangoes] = useState([]);

  const fetchAllMangoes = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/api/mango/get");
      setMangoes(data?.allData);
    } catch (error) {
      console.error("Error fetching mangoes:", error);
    }
  };

  useEffect(() => {
    fetchAllMangoes();
  }, []);

  return (
    <div className="bg-yellow-50 min-h-screen px-4 md:px-10 py-8">
      <h1 className="text-3xl md:text-4xl font-bold text-yellow-700 text-center mb-10">
        All Mango Products 🥭
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {mangoes.map((mango) => (
          <div
            key={mango._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg p-4"
          >
            <img
              src={mango?.image?.url}
              alt={mango?.name}
              className="w-full h-52 object-cover rounded-xl mb-4"
            />
            <h2 className="text-xl font-semibold text-yellow-800">{mango.name}</h2>
            <p className="text-gray-600 text-sm mb-2">{mango.description}</p>
            <p className="text-yellow-700 font-bold text-lg">Rs {mango.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
