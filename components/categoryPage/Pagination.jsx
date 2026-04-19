"use client";

import { useState } from "react";
import Image from "next/image";

const Pagination = () => {
  const totalPages = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const renderPageButton = (page) => (
    <div
      key={page}
      className={`min-w-[36px] h-[36px] text-xs flex justify-center items-center rounded-md px-2 cursor-pointer
        ${
          page === currentPage
            ? "bg-primary-gray font-semibold"
            : "hover:bg-gray-200"
        }
      `}
      onClick={() => setCurrentPage(page)}
    >
      {page}
    </div>
  );

  return (
    <div className="flex justify-between items-center gap-2">
      {/* PREVIOUS */}
      <button
        className="py-2 px-3 flex items-center gap-2 border-2 border-black/10 rounded-lg cursor-pointer disabled:opacity-50"
        onClick={handlePrev}
        disabled={currentPage === 1}
      >
        <Image src="/small-arrow-left.svg" width={16} height={16} alt="arrow left" />
        <span className="text-sm font-medium">Previous</span>
      </button>

      {/* PAGES - Mobile View */}
      <div className="flex gap-2 block min-[940px]:hidden">
        {renderPageButton(1)}
        {renderPageButton(2)}
        <div className="min-w-[36px] h-[36px] text-xs flex justify-center items-center rounded-md text-gray-400">...</div>
        {renderPageButton(9)}
        {renderPageButton(10)}
      </div>

      {/* PAGES - Wide View */}
      <div className="flex gap-2 hidden min-[940px]:flex">
        {renderPageButton(1)}
        {renderPageButton(2)}
        {renderPageButton(3)}
        <div className="min-w-[36px] h-[36px] text-xs flex justify-center items-center rounded-md text-gray-400">...</div>
        {renderPageButton(8)}
        {renderPageButton(9)}
        {renderPageButton(10)}
      </div>

      {/* NEXT */}
      <button
        className="py-2 px-3 flex items-center gap-2 border-2 border-black/10 rounded-lg cursor-pointer disabled:opacity-50"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        <span className="text-sm font-medium">Next</span>
        <Image src="/small-arrow-right.svg" width={16} height={16} alt="arrow right" />
      </button>
    </div>
  );
};

export default Pagination;
