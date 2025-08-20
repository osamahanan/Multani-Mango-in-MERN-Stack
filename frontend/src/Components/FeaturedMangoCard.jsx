import React from "react";
import { motion } from "framer-motion";

const FeaturedMangoCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-6xl mx-auto bg-white shadow-xl rounded-3xl overflow-hidden flex flex-col md:flex-row items-center gap-8 p-6 md:p-10 my-16"
    >
      <img
        src="https://media.istockphoto.com/id/502731884/photo/ripe-papaya.jpg?s=1024x1024&w=is&k=20&c=saWxUQRkXUHjvN9_1FoC9ttHzXjjms_cbZW1Rhj5IFM="
        alt="Featured Mango"
        className="w-full md:w-1/2 h-80 object-cover rounded-2xl"
      />

      <div className="flex-1">
        <h2 className="text-3xl font-extrabold text-yellow-700 mb-4">
          Featured: Sindhri Mango 🥭
        </h2>
        <p className="text-gray-600 mb-4 text-lg">
          Sindhri is known as the queen of mangoes! Grown in Sindh, it’s juicy,
          aromatic, and incredibly sweet. Perfect for juices, desserts, and
          eating fresh.
        </p>
        <p className="text-xl font-bold text-yellow-600 mb-6">Price: Rs. 300/kg</p>
        <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full font-semibold transition duration-300 shadow-md">
          Buy Now
        </button>
      </div>
    </motion.div>
  );
};

export default FeaturedMangoCard;
