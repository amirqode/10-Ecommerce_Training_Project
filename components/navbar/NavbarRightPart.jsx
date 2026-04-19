'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NavbarRightPart = () => {
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const updateCartCount = () => {
            const cartItems = JSON.parse(localStorage.getItem("cart") || "[]");
            setCartCount(cartItems.length);
        };
    
        // Initial load
        updateCartCount();
    
        // Listen for cart updates
        window.addEventListener("cartUpdated", updateCartCount);
    
        // Cleanup
        return () => {
            window.removeEventListener("cartUpdated", updateCartCount);
        };
    }, []);
    

    return (
        <div className="flex justify-end gap-x-3">
            {/* SEARCH */}
            <div className="md:w-full">
                <Image 
                    src={'/search.svg'}
                    width={23}
                    height={23}
                    alt="search icon"
                    className="cursor-pointer md:hidden"
                />
                <div className="relative bg-primary-gray py-3 pl-12 rounded-full w-full flex-1 hidden md:flex">
                    <input 
                        type="text" 
                        placeholder="Search for products..."
                        className="w-full font-Satoshi"
                    />
                    <Link href={'/'}>
                        <Image 
                            src={'/search-gray.svg'}
                            width={20}
                            height={20}
                            alt="search-icon"
                            className="absolute top-1/2 -translate-y-1/2 left-3"
                        />
                    </Link>
                </div>
            </div>

            {/* CART ICON */}
            <Link href={'/cart'} className="relative flex md:ml-5 md:mr-1">
                <Image 
                    src={'/shop.svg'}
                    width={23}
                    height={23}
                    alt="shop icon"
                    className="cursor-pointer"
                />
                {cartCount > 0 && (
                    <span className="size-5 flex justify-center items-center text-white rounded-full bg-rose-600 absolute -top-3 md:top-0 -right-2 md:-right-3 text-xs">
                        {cartCount}
                    </span>
                )}
            </Link>

            {/* USER ICON */}
            <Image 
                src={'/user.svg'}
                width={23}
                height={23}
                alt="user icon"
                className="cursor-pointer"
            />
        </div>
    );
};

export default NavbarRightPart;
