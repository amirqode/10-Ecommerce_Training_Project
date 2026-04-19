"use client";
import { useEffect, useState } from "react";
import TopPart from "./TopPart";
import Comment from "../common/Comment";

const HappyCustomers = () => {
    const [comments, setComments] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const fetchComments = async () => {
            const res = await fetch('https://dummyjson.com/products/category/mens-shirts');
            const data = await res.json();
            const filtered = data.products.flatMap((product) =>
                product.reviews
                    .filter((review) => review.rating > 3)
                    .map((review) => ({
                        ...review,
                        productId: product.id,
                    }))
            );
            setComments(filtered);
        };

        fetchComments();
    }, []);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % comments.length);
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + comments.length) % comments.length);
    };

    return (
        <div className="py-16">
            <div className=" custom-container flex items-end justify-between w-full">
                <TopPart onNext={handleNext} onPrev={handlePrev} />
            </div>
            <div className="mt-6 md:mt-10">
                <Comment comments={comments} currentIndex={currentIndex} />
            </div>
        </div>
    );
};

export default HappyCustomers;