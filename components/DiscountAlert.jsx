"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const DiscountAlert = () => {
    const [isVisible, setIsVisible] = useState(true);

    return (
        isVisible && (
            <div className="bg-black text-white font-Satoshi py-2 text-center text-xs md:text-sm flex justify-center items-center">
                <div className="relative size-full custom-container">
                    Sign up and get 20% off your first order. <Link href={'/'} className="underline">Sign Up Now</Link>
                    <Image 
                        src={'/close.png'}
                        width={10}
                        height={10}
                        className="cursor-pointer hidden md:flex md:absolute top-1/2 -translate-y-1/2 right-[1.345rem]"
                        alt="close image"
                        onClick={() => setIsVisible(false)}
                    />
                </div>
            </div>
        )
    );
}

export default DiscountAlert;
