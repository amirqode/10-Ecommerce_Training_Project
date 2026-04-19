'use client'

import { useState } from "react";
import Image from "next/image";

const colorOptions = [
  { id: 1, color: "bg-yellow-950/90" },
  { id: 2, color: "bg-sky-950/90" },
  { id: 3, color: "bg-green-950" },
];

const sizeOptions = ["Small", "Medium", "Large", "X-Large"];

const ProductDatas = ({name , stars , price , discount , description , thumbnail}) => {

  // STARS RENDERING
    const renderStars = () => {
      if (stars == null || stars === "") {
        return null;
      }

      const fullStars = Math.floor(stars);
      const hasHalfStar = stars % 1 !== 0;
      const totalStars = [];

      for (let i = 0; i < fullStars; i++) {
        totalStars.push(
          <Image
            key={`full-star-${i}`}
            src="/star.png"
            width={16}
            height={16}
            alt=""
            className="md:size-5"
          />
        );
      }

      if (hasHalfStar) {
        totalStars.push(
          <Image
            key="half-star"
            src="/half-star.png"
            width={8}
            height={8}
            alt=""
            className="md:w-2.5 md:h-5"
          />
        );
      }

      return totalStars;
    };

    // CALCULATING DISCOUNT PRICE
    const oldPrice = discount > 0 ? (price / (1 - discount / 100)).toFixed(2) : null;

    // SELECTING COLOR SETUP
    const [selectedColor, setSelectedColor] = useState(1);

    // SELECTING SIZE
    const [selectedSize, setSelectedSize] = useState("Large");

    // QUANTITY
    const [quantity, setQuantity] = useState(1);

    function handleDecrease(){
      setQuantity((prev) => Math.max(1 , prev - 1))
    }

    function handleIncrease(){
      setQuantity((prev) => Math.min(4 , prev + 1))
    }

    const handleAddToCart = () => {
      const selectedColorObj = colorOptions.find(c => c.id === selectedColor);
    
      const newItem = {
        id: `${name}-${selectedColor}-${selectedSize}`, // unique identifier
        thumbnail,
        title: name,
        size: selectedSize,
        color: selectedColorObj?.color,
        price,
        discountPercentage: discount,
        quantity,
      };
    
      const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    
      const existingIndex = existingCart.findIndex(item => item.title === newItem.title);
    
      if (existingIndex >= 0) {
        // if item exists, update quantity
        existingCart[existingIndex].quantity += quantity;
      } else {
        existingCart.push(newItem);
      }
    
      localStorage.setItem("cart", JSON.stringify(existingCart));

      window.dispatchEvent(new Event("cartUpdated"));
    
      // optionally show success toast or something
      console.log("Added to cart:", newItem);
    };
    

    return (
        <div className="font-Satoshi">
            {/* PART 1 PRODUCT DATAS */}
            <div className="flex flex-col justify-center gap-3.5 pb-5 border-b border-black/10">
                <h4 className="font-black text-2xl md:text-[40px] min-[888px]:text-base capitalize">{name}</h4>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                        {renderStars()}
                    </div>
                    <span className="text-sm">
                      {stars && (
                        <>
                          {(Math.floor(stars * 10) / 10).toFixed(1)}
                          <span className="text-black/60">/5</span>
                        </>
                      )}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                <span className="font-bold text-2xl md:text-3xl">${price}</span>
                {discount > 0 && oldPrice && (
                    <div className="flex items-center gap-3">
                        <span className="font-bold text-2xl md:text-3xl text-black/40 line-through">${oldPrice}</span>
                        <div className="py-1 px-3 text-sm md:text-base bg-rose-100 rounded-full text-rose-500 font-medium">
                            <span>-{Math.floor(discount)}%</span>
                        </div>
                    </div>
                )}
                </div>
                <p className="text-black/60 text-sm md:text-base">{description}</p>
            </div>
            {/* PART 2 PRODUCT COLORS */}
            <div className="py-5 flex flex-col justify-center items-start gap-2 border-b border-black/10">
              <h5 className="text-black/60 text-sm">Select Colors</h5>
              <div className="flex gap-2.5">
                {colorOptions.map((option) => (
                  <span
                    key={option.id}
                    className={`relative size-8 rounded-full flex justify-center items-center cursor-pointer ${option.color}`}
                    onClick={() => setSelectedColor(option.id)}
                  >
                    {selectedColor === option.id && (
                      <Image 
                        src="/color-tik.svg"
                        width={16}
                        height={16}
                        alt="tik svg"
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>
            {/* PART 3 PRODUCT SIZES */}
            <div className="py-5 flex flex-col justify-center items-start gap-2 border-b border-black/10">
              <h5 className="text-black/60 text-sm">Select Size</h5>
              <div className="flex items-center justify-start flex-wrap gap-2.5">
                {sizeOptions.map((size) => (
                  <span
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 px-5 text-xs md:text-base rounded-full cursor-pointer transition-all duration-200 ${
                      selectedSize === size ? "bg-black text-white" : "bg-primary-gray"
                    }`}
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
            {/* PART 4 PRODUCT ADD TO CART */}
            <div className="pt-5 flex flex-col justify-center items-start gap-2">
              <div className="w-full flex items-center gap-4">
                <div className="w-[10rem] flex items-center justify-evenly gap-4 bg-primary-gray px-3.5 py-2 rounded-full">
                  <Image
                    src={"/minus.svg"}
                    width={16}
                    height={16}
                    alt="minus icon"
                    className={`cursor-pointer ${quantity === 1 ? 'opacity-50 pointer-events-none' : ''}`}
                    onClick={handleDecrease}
                  />
                  <span className="text-sm">{quantity}</span>
                  <Image
                    src={"/plus.svg"}
                    width={16}
                    height={16}
                    alt="plus icon"
                    className={`cursor-pointer ${quantity === 4 ? 'opacity-50 pointer-events-none' : ''}`}
                    onClick={handleIncrease}
                  />
                </div>
                <button className="py-2.5 text-xs md:text-base w-full bg-black text-white rounded-full cursor-pointer" onClick={handleAddToCart}>
                  Add to Cart
                </button>
              </div>
            </div>
        </div>
    );
}

export default ProductDatas;