'use client';

import Image from "next/image";
import { useState } from "react";
import ReactSlider from "react-slider";
import { motion, AnimatePresence } from "framer-motion";

const Filters = () => {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState("blue-600");
  const [selectedSize, setSelectedSize] = useState("Large");

  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isColorsOpen, setIsColorsOpen] = useState(true);
  const [isSizeOpen, setIsSizeOpen] = useState(true);
  const [isStyleOpen, setIsStyleOpen] = useState(true);

  const colorClassMap = {
    "green-600": "bg-green-600 border-green-800",
    "red-600": "bg-red-600 border-red-800",
    "yellow-600": "bg-yellow-600 border-yellow-800",
    "orange-600": "bg-orange-600 border-orange-800",
    "sky-600": "bg-sky-600 border-sky-800",
    "blue-600": "bg-blue-600 border-blue-800",
    "purple-600": "bg-purple-600 border-purple-800",
    "pink-600": "bg-pink-600 border-pink-800",
    "white": "bg-white border-gray-300",
    "black": "bg-black border-black",
  };

  const renderFilterContent = () => (
    <>
      <div className="py-4 flex items-center justify-between border-b border-black/10">
        <h1 className="font-semibold text-xl">Filters</h1>
        <Image
          src={"/gray-close.svg"}
          width={22}
          height={22}
          alt="close icon"
          className="cursor-pointer min-[940px]:hidden"
          onClick={() => setIsFilterOpen(false)}
        />
        <Image 
            src={'/filter.svg'}
            width={20}
            height={20}
            alt="filter icon"
            className="cursor-pointer hidden min-[940px]:flex"
        />
      </div>

      <div className="py-4 flex flex-col justify-center gap-4 border-b border-black/10">
        {["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"].map((item, index) => (
          <div className="flex items-center justify-between" key={index}>
            <span className="text-base text-black/60">{item}</span>
            <Image
              src={"/small-right-arrow.svg"}
              width={16}
              height={16}
              alt="arrow right icon"
            />
          </div>
        ))}
      </div>

      <div className="py-4 border-b border-black/10">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-semibold text-xl">Price</h1>
          <Image
            src="/small-arrow-up.svg"
            width={16}
            height={16}
            alt="arrow icon"
            className={`cursor-pointer transition-transform ${isPriceOpen ? "rotate-180" : ""}`}
            onClick={() => setIsPriceOpen(!isPriceOpen)}
          />
        </div>
        {isPriceOpen && (
          <>
            <ReactSlider
              className="h-2 relative"
              value={priceRange}
              min={0}
              max={1000}
              step={10}
              minDistance={20}
              onChange={(value) => setPriceRange(value)}
              pearling
              renderTrack={(props, state) => (
                <div
                  {...props}
                  className={`h-2 rounded-full absolute top-1/2 -translate-y-1/2 ${
                    state.index === 1 ? "bg-black" : "bg-primary-gray"
                  }`}
                />
              )}
              renderThumb={(props) => (
                <div
                  {...props}
                  className="size-5 bg-black rounded-full border-2 shadow-md cursor-pointer top-1/2 -translate-y-1/2 absolute"
                />
              )}
            />
            <div className="mt-4 font-bold flex justify-between text-sm text-black">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </>
        )}
      </div>

      <div className="py-4 border-b border-black/10">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-semibold text-xl">Colors</h1>
          <Image
            src="/small-arrow-up.svg"
            width={16}
            height={16}
            alt="arrow icon"
            className={`cursor-pointer transition-transform ${isColorsOpen ? "rotate-180" : ""}`}
            onClick={() => setIsColorsOpen(!isColorsOpen)}
          />
        </div>
        {isColorsOpen && (
          <div className="flex items-center gap-4 flex-wrap">
            {Object.keys(colorClassMap).map((color, idx) => (
              <span
                key={idx}
                className={`size-9 flex justify-center items-center rounded-full border cursor-pointer ${colorClassMap[color]}`}
                onClick={() => setSelectedColor(color)}
              >
                {selectedColor === color && (
                  <Image
                    src={"/color-tik.svg"}
                    width={18}
                    height={18}
                    alt="tik"
                  />
                )}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="py-4 border-b border-black/10">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-semibold text-xl">Size</h1>
          <Image
            src="/small-arrow-up.svg"
            width={16}
            height={16}
            alt="arrow icon"
            className={`cursor-pointer transition-transform ${isSizeOpen ? "rotate-180" : ""}`}
            onClick={() => setIsSizeOpen(!isSizeOpen)}
          />
        </div>
        {isSizeOpen && (
          <div className="flex flex-wrap gap-2">
            {[
              "XX-Small", "X-Small", "Small", "Medium", "Large",
              "X-Large", "XX-Large", "3X-Large", "4X-Large"
            ].map((size, index) => (
              <span
                key={index}
                className={`py-2.5 px-4 rounded-full text-sm cursor-pointer ${
                  selectedSize === size
                    ? "bg-black text-white"
                    : "bg-primary-gray"
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="py-4 flex flex-col justify-center gap-4">
        <div className="flex items-center justify-between">
          <h1 className="font-semibold text-xl">Style</h1>
          <Image
            src="/small-arrow-up.svg"
            width={16}
            height={16}
            alt="arrow icon"
            className={`cursor-pointer transition-transform ${isStyleOpen ? "rotate-180" : ""}`}
            onClick={() => setIsStyleOpen(!isStyleOpen)}
          />
        </div>
        {isStyleOpen && (
          <>
            {["Casual", "Formal", "Party", "Gym"].map((item, index) => (
              <div
                className="flex items-center justify-between"
                key={index}
              >
                <span className="text-base text-black/60">{item}</span>
                <Image
                  src={"/small-right-arrow.svg"}
                  width={16}
                  height={16}
                  alt="arrow right icon"
                />
              </div>
            ))}
            <div>
              <button className="w-full text-white text-sm bg-black py-2.5 rounded-full cursor-pointer">
                Apply Filter
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );

  return (
    <div>
      <button
        className="p-2 bg-primary-gray border border-black/10 rounded-full cursor-pointer min-[940px]:hidden absolute top-0 right-0"
        onClick={() => setIsFilterOpen(true)}
      >
        <Image src={"/filter.svg"} width={16} height={16} alt="filter icon" />
      </button>

      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 bg-black/40 flex items-end min-[940px]:hidden"
            onClick={() => setIsFilterOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              key="panel"
              className="w-full px-5 rounded-t-2xl bg-white border border-black/10 max-h-[90%] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {renderFilterContent()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hidden min-[940px]:block w-[295px] bg-white border border-black/10 px-5 rounded-2xl">
        {renderFilterContent()}
      </div>
    </div>
  );
};

export default Filters;
