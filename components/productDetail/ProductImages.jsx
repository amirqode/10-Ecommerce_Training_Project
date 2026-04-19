'use client';

import Image from "next/image";
import { useState } from "react";

const ProductImages = ({ images = [] }) => {
  const [selectedImg, setSelectedImg] = useState(images[0]);

  return (
    <div className="flex flex-col justify-center gap-4 h-full md:flex-row-reverse">
      {/* Main Image */}
      <div className="relative w-full h-[20rem] md:h-full flex justify-center items-center rounded-3xl overflow-hidden bg-primary-gray">
        <Image
          src={selectedImg}
          fill
          alt="Selected product"
          className="object-contain"
        />
      </div>

      {/* Thumbnail Images */}
      <div className="flex justify-center gap-4 md:flex-col">
        {images.map((img, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImg(img)}
            className={`relative w-[8rem] h-[8rem] md:w-[152px] md:h-full rounded-3xl overflow-hidden cursor-pointer border-2 transition duration-300 ${
              img === selectedImg
                ? 'border-black'
                : 'border-transparent hover:border-black/20'
            } bg-primary-gray`}
          >
            <Image
              src={img}
              fill
              alt={`Thumbnail ${idx + 1}`}
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductImages;
