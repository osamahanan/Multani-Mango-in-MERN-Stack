import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MangoGallery from "./MangoGallery";
import FeaturedMangoCard from "./FeaturedMangoCard";
import axios from "axios";



const HomePage = () => {
 const [mangoes, setMangoes] = useState([])

 const HomePageMangoes = async()=>{
try {
  const {data} = await axios.get("http://localhost:3000/api/mango/get")
  setMangoes(data?.allData)
} catch (error) {
 console.error("Error fetching products:", error);  
}
 }
 useEffect(() => {
  HomePageMangoes();
 }, []);
 

  return (
    <>
      <MangoGallery />
      <section className="bg-yellow-50 px-4 md:px-10">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-700 text-center mb-10">
          Explore Our Mango Collection 🥭
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mangoes?.map((mango, idx) => (
            <motion.div
              key={mango?._id}
              
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition duration-300"
            >
             <Link to={`/product/${mango?._id}`}>
              <img
                src={mango?.image?.url}
                alt={mango?.name}
                className="w-full h-56 object-cover rounded-t-2xl"
              /></Link>
              <div className="p-5">
                <h3 className="text-xl font-bold text-yellow-800 mb-2">
                  {mango?.name}
                </h3>
                <p className="text-gray-600 text-sm mb-2">{mango?.description}</p>
                <p className="text-lg font-semibold text-yellow-700">{mango?.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <FeaturedMangoCard />
        </div>
      </section>
    </>
  );
};

export default HomePage;
