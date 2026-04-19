"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const renderStars = (rating) => {
    const stars = [];
    const roundedRating = Math.round(rating);
    for (let i = 0; i < 5; i++) {
        if (i < roundedRating) {
            stars.push(
                <Image
                    key={i}
                    src={'/star.png'}
                    width={20}
                    height={20}
                    alt="star"
                />
            );
        }
    }
    return stars;
};

const Comment = ({ comments, currentIndex }) => {
    if (!comments.length) return <div>Loading...</div>;

    const getVisibleComments = () => {
        const visibleComments = [];
        for (let i = -2; i <= 2; i++) {
            const index = (currentIndex + i + comments.length) % comments.length;
            visibleComments.push({
                comment: comments[index],
                position: i
            });
        }
        return visibleComments;
    };

    return (
        <div className="custom-container md:max-w-full font-Satoshi">
            {/* Mobile view - Single comment */}
            <div className="block md:hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                        className="p-6 h-[186px] overflow-hidden flex flex-col gap-2 border border-black/10 rounded-2xl mb-4"
                    >
                        <div className="flex items-center gap-1">
                            {renderStars(comments[currentIndex].rating)}
                        </div>
                        <div className="flex items-center gap-1.5">
                            <h5 className="font-bold text-lg">
                                <motion.span
                                    key={comments[currentIndex].reviewerName}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {comments[currentIndex].reviewerName}
                                </motion.span>
                            </h5>
                            <Image
                                src={'/tik.png'}
                                width={19}
                                height={19}
                                alt="user valid"
                            />
                        </div>
                        <p className="text-sm text-black/60">
                            <motion.span
                                key={comments[currentIndex].comment}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                >
                                "{comments[currentIndex].comment}"
                            </motion.span>
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Medium and larger screens - Five comments */}
            <div className="hidden md:flex md:items-center md:gap-4 md:justify-center">
                <AnimatePresence mode="wait">
                    {getVisibleComments().map(({ comment, position }, index) => (
                        <motion.div
                            key={`${comment.productId}-${currentIndex}-${position}`} // Unique key per position
                            initial={{ 
                                opacity: 0, 
                                x: 50,
                                filter: position === -2 || position === 2 ? 'blur(4px)' : 'blur(0px)' // Set initial blur
                            }}
                            animate={{ 
                                opacity: 1, 
                                x: 0,
                                filter: position === -2 || position === 2 ? 'blur(4px)' : 'blur(0px)' // Maintain blur
                            }}
                            exit={{ 
                                opacity: 0, 
                                x: -50,
                                filter: 'blur(0px)' // Ensure no blur on exit
                            }}
                            transition={{ duration: 0.3 }}
                            className={`p-6 h-[240px] overflow-hidden flex flex-col gap-2 border border-black/10 rounded-2xl
                                ${position === -2 || position === 2 ? 'opacity-70' : 'opacity-100'}
                                ${position === 0 ? 'z-10' : 'z-0'}`}
                            style={{ 
                                width: position === -2 || position === 2 ? '12%' : '23.3%',
                                margin: position === -2 || position === 2 ? '0 8px' : '0'
                            }}
                        >
                            <div className="flex items-center gap-1">
                                {renderStars(comment.rating)}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <h5 className="font-bold text-lg">
                                    <motion.span
                                        key={comment.reviewerName}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {comment.reviewerName}
                                    </motion.span>
                                </h5>
                                <Image
                                    src={'/tik.png'}
                                    width={19}
                                    height={19}
                                    alt="user valid"
                                />
                            </div>
                            <p className="text-sm text-black/60">
                                <motion.span
                                    key={comment.comment}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    "{comment.comment}"
                                </motion.span>
                            </p>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Comment;