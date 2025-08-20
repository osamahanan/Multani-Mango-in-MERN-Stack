import React from "react";
import { motion } from "framer-motion";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
const teamMembers = [
  {
    name: "Ayoub Khan",
    role: "Founder & CEO",
    img: "ayoub.jpg",
  },
  {
    name: "Younis Irfan",
    role: "Marketing Head",
    img: "younis.jpg",
  },
  {
    name: "Usama hanan",
    role: "Operations Manager",
    img: "usama.jpg",
  },
];

const About = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 text-yellow-900">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-extrabold mb-8 pt-8 text-yellow-700 text-center"
      >
        About MangoStore 🥭
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="max-w-3xl mx-auto text-center text-lg md:text-xl leading-relaxed mb-12"
      >
        At MangoStore, our mission is to bring the freshest, juiciest mangoes
        straight from the farms of Pakistan to your doorstep. We believe in
        quality, authenticity, and making the mango-buying experience easy and
        delightful for everyone.
      </motion.p>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.2 } },
          hidden: { opacity: 0, y: 50 },
        }}
        className="grid grid-cols-1 md:grid-cols-3 gap-10"
      >
       {teamMembers.map(({ name, role, img }, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.2 }}
    whileHover={{ scale: 1.05 }}
    className="bg-yellow-100 rounded-2xl shadow-lg hover:shadow-2xl p-6 flex flex-col items-center text-center transition-shadow duration-300"
  >
    <img
      src={img}
      alt={name}
      className="w-32 h-32 rounded-full object-cover border-4 border-yellow-300 mb-4 
                 grayscale hover:grayscale-0 hover:scale-105 transition-all duration-500"
    />

    <h3 className="text-xl font-semibold text-yellow-700">{name}</h3>
    <p className="text-yellow-800">{role}</p>
  </motion.div>
))}


      </motion.div>
    </section>
  );
};

export default About;
