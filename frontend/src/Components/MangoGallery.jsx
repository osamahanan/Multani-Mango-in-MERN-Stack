import React from "react";

const mangoImages = [
  "https://www.mango.org/wp-content/uploads/2024/07/shutterstock_1361566754.jpg",
  "https://media.istockphoto.com/id/1435602229/photo/close-up-of-red-mangoes.jpg?s=612x612&w=0&k=20&c=a2uO7Ly-irGjtfqZC0ZTt9ps_Sh8S3a6ulf-TMRebao=",
  "https://deyga.in/cdn/shop/articles/mangoes-cover-1.jpg?v=1617118328",
];

const MangoGallery = () => {
  const repeatedImages = [...mangoImages, ...mangoImages]; // 2x for seamless loop

  return (
    <section className="bg-yellow-50 py-24 px-4 overflow-hidden mt-12">
      <h2 className="text-3xl md:text-4xl font-bold text-yellow-700 text-center mb-12">
        Our Premium Mangoes 🥭
      </h2>

      <div className="relative w-full h-72 overflow-hidden">
        <div className="flex w-max animate-slide-left space-x-6">
          {repeatedImages.map((src, idx) => (
            <div
              key={idx}
              className="w-64 h-64 min-w-[16rem] flex-shrink-0 rounded-3xl overflow-hidden shadow-lg bg-white hover:scale-105 transition-transform duration-500"
            >
              <img
                src={src}
                alt={`Mango ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MangoGallery;
