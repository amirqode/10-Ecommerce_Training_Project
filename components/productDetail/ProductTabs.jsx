'use client'

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Comment from "./Comment";

const ProductTabs = ({reviews = []}) => {
  const [activeTab, setActiveTab] = useState("reviews");

  const tabContentVariants = {
    initial: { opacity: 0, y: -10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
  };

  return (
    <div className="my-6">
      {/* TAB TITLES */}
      <div className="flex items-center justify-between md:justify-evenly border-b border-black/10">
        <div
          onClick={() => setActiveTab("details")}
          className={`py-4 md:w-full md:text-center cursor-pointer ${
            activeTab === "details" ? "border-b-2 font-semibold" : "text-black/60"
          }`}
        >
          <h4>Product Details</h4>
        </div>
        <div
          onClick={() => setActiveTab("reviews")}
          className={`py-4 md:w-full md:text-center cursor-pointer ${
            activeTab === "reviews" ? "border-b-2 font-semibold" : "text-black/60"
          }`}
        >
          <h4>Rating & Reviews</h4>
        </div>
        <div
          onClick={() => setActiveTab("faqs")}
          className={`py-4 md:w-full md:text-center cursor-pointer ${
            activeTab === "faqs" ? "border-b-2 font-semibold" : "text-black/60"
          }`}
        >
          <h4>FAQs</h4>
        </div>
      </div>

      {/* TAB CONTENTS WITH TRANSITION */}
      <div className="">
        <AnimatePresence mode="wait">
          {activeTab === "details" && (
            <motion.div
              key="details"
              variants={tabContentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="text-center py-6"
            >
              Product Detail Tab
            </motion.div>
          )}
          {activeTab === "reviews" && (
            <motion.div
              key="reviews"
              variants={tabContentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="flex flex-col justify-center items-center"
            >
                <div className="w-full py-6 flex items-center justify-between">
                    <div>
                        <h4 className="text-xl font-bold">All Reviews <span className="text-sm text-black/60">({reviews.length})</span></h4>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="size-9 rounded-full bg-primary-gray flex justify-center items-center">
                            <Image 
                                src={'/filter.svg'}
                                width={17}
                                height={17}
                                alt="filter icon"
                                className="cursor-pointer"
                            />
                        </div>
                        <button className="py-2.5 px-5 text-xs bg-black rounded-full text-white cursor-pointer">
                            Write a Review
                        </button>
                    </div>
                </div>
                <div className="w-full flex flex-col justify-center items-center gap-4 md:grid md:grid-cols-2">
                    {reviews.length > 0 ? (
                        reviews.map((review, index) => (
                        <Comment
                            key={index}
                            rating={review.rating}
                            name={review.reviewerName}
                            description={review.comment}
                            date={review.date}
                        />
                        ))
                    ) : (
                        <p className="text-center text-black/60">No reviews yet.</p>
                    )}
                </div>
                <div className="mt-6">
                    <button className="py-3 px-8 bg-transparent border border-black/10 rounded-full cursor-pointer font-medium text-sm md:text-base">Load More Reviews</button>
                </div>
            </motion.div>
            )}
            {activeTab === "faqs" && (
                <motion.div
                key="faqs"
                variants={tabContentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="text-center py-6"
                >
                FAQs Tab
                </motion.div>
            )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProductTabs;
