// src/NavbarComponents/ProductDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext'; // if you're using context
import axios from 'axios';
import toast from 'react-hot-toast';

// Dummy mango data


const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);

  // CartContext (optional, only if you're using cart context)
  const getOneMangoDetail = async () => {

    try {
      const { data } = await axios.get(`http://localhost:3000/api/single/${id}`);
      setProduct(data?.singleMango)
      console.log("Fetched Data:", data);
    } catch (error) {
      console.log(error);

    }
  }

  useEffect(() => {
    getOneMangoDetail()
  }, [])

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/checkout");
  };
  const HandleAddToCart = () => {
    addToCart(product); // ✅ item add ho raha
    toast.success("Item added to cart!");
  }

  if (!product) return <div className="text-center py-20 text-xl text-red-500">Product not found</div>;

  return (
    <div className="px-6 md:px-20 py-28 grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
      {/* Image */}
      <div className="flex justify-center items-center">
        <img
          src={product?.image?.url}
          alt="Product"
          className="w-full max-w-md object-contain rounded-xl shadow-lg"
        />
      </div>

      {/* Info */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{product?.name}</h1>

        <p className="text-gray-700 text-lg mb-4 font-medium">{product?.description}</p>

        <div className="text-2xl text-yellow-600 font-bold mb-1">PKR {product?.price}</div>
        <div className="text-gray-500 line-through">PKR {Math.round(product?.price * 1.1)}</div>
        <div className="text-green-600 mb-6">Save 10%</div>

        <div className="flex gap-4">
          <button
            onClick={HandleAddToCart}
            className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-900 transition"
          >
            Add to Cart
          </button>

          <button
            onClick={handleBuyNow}
            className="bg-yellow-500 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-600 transition"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
