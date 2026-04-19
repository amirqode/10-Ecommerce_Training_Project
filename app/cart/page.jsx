'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import Breadcrumbs from "@/components/common/Breadcrumbs";

const Page = () => {
    const [cartItems, setCartItems] = useState([]);

    const crumbs = [
        { label: 'Home', href: '/' },
        { label: 'Cart' },
    ];

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartItems(storedCart);
    }, []);

    const handleQuantityChange = (id, size, color, change) => {
        const updatedCart = cartItems.map((item) => {
            if (item.id === id && item.size === size && item.color === color) {
                const newQty = Math.min(4, Math.max(1, item.quantity + change));
                return { ...item, quantity: newQty };
            }
            return item;
        });
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        window.dispatchEvent(new Event("cartUpdated"));
    };

    const handleRemove = (id, size, color) => {
        const updatedCart = cartItems.filter(
            (item) => !(item.id === id && item.size === size && item.color === color)
        );
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        window.dispatchEvent(new Event("cartUpdated"));
    };

    return (
        <div className="custom-container font-Satoshi">
            {/* BREADCRUMBS */}
            <div className='py-4'>
                <Breadcrumbs items={crumbs} />
            </div>
            <div className="flex flex-col gap-4">
                <h1 className="text-3xl font-bold">YOUR CART</h1>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:w-full">
                    <div className="lg:w-3/5">
                        {cartItems.length === 0 ? (
                            <div className="w-full text-center py-20 border border-black/10 rounded-3xl">
                                <h2 className="text-lg font-semibold text-black/60">🛒 Your cart is empty.</h2>
                            </div>
                        ) : (
                            <div className="border border-black/10 rounded-3xl px-4 flex flex-col justify-center">
                                {cartItems.map((item, index) => (
                                    <div
                                        className={`flex items-center gap-4 py-4 ${index !== cartItems.length - 1 ? 'border-b border-black/10' : ''}`}
                                        key={index}
                                    >
                                        {/* PRODUCT IMAGE */}
                                        <div className="size-[100px] bg-primary-gray rounded-xl shrink-0">
                                            <Image 
                                                src={item.thumbnail}
                                                alt={item.title}
                                                width={100}
                                                height={100}
                                                className="object-cover"
                                            />
                                        </div>

                                        {/* PRODUCT DATA */}
                                        <div className="w-full flex flex-col justify-between gap-4">
                                            <div className="flex w-full justify-between items-start">
                                                <div className="flex flex-col gap-1">
                                                    <h1 className="font-semibold">{item.title}</h1>
                                                    <div className="text-xs text-black/60 flex items-center gap-1">
                                                        <h4 className="font-medium text-black">Size:</h4>
                                                        <span>{item.size}</span>
                                                    </div>
                                                    <div className="text-xs text-black/60 flex items-center gap-1">
                                                        <h4 className="text-black font-medium">Color:</h4>
                                                        <span
                                                            className="inline-block w-4 h-4 rounded-full"
                                                            style={{ backgroundColor: item.color }}
                                                        ></span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <Image 
                                                        src={'/trash.svg'}
                                                        width={24}
                                                        height={24}
                                                        alt="trash icon"
                                                        className="cursor-pointer"
                                                        onClick={() => handleRemove(item.id, item.size, item.color)}
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <span className="text-xl font-bold">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </span>
                                                <div className="flex justify-evenly items-center gap-2 bg-primary-gray rounded-full w-[105px] py-1.5">
                                                    <Image 
                                                        src={'/minus.svg'}
                                                        width={16}
                                                        height={16}
                                                        alt="minus icon"
                                                        className={`cursor-pointer ${item.quantity === 1 ? 'opacity-50 pointer-events-none' : ''}`}
                                                        onClick={() => handleQuantityChange(item.id, item.size, item.color, -1)}
                                                    />
                                                    <span className="text-sm">{item.quantity}</span>
                                                    <Image 
                                                        src={'/plus.svg'}
                                                        width={16}
                                                        height={16}
                                                        alt="plus icon"
                                                        className={`cursor-pointer ${item.quantity === 4 ? 'opacity-50 pointer-events-none' : ''}`}
                                                        onClick={() => handleQuantityChange(item.id, item.size, item.color, 1)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* SUMMARY */}
                    <div className="lg:w-2/5 mb-8 p-4 border border-black/10 rounded-3xl">
                        <h1 className="text-xl font-bold">Order Summery</h1>

                        {(() => {
                            const subtotal = cartItems.reduce(
                                (total, item) => total + item.price * item.quantity,
                                0
                            );

                            const discount = cartItems.reduce(
                                (total, item) =>
                                    total + (item.price * (item.discountPercentage || 0) / 100) * item.quantity,
                                0
                            );

                            const deliveryFee = 15;
                            const total = subtotal - discount + deliveryFee;

                            return (
                                <>
                                    <div className="flex flex-col gap-4 py-4 border-b border-black/10">
                                        <div className="flex items-center justify-between">
                                            <span className="text-black/60">Subtotal</span>
                                            <span className="text-black font-semibold">
                                                ${subtotal.toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-black/60">Discount</span>
                                            <span className="text-rose-500 font-semibold">
                                                -${discount.toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-black/60">Delivery Fee</span>
                                            <span className="text-black font-semibold">${deliveryFee.toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <div className="py-4 flex flex-col gap-4">
                                        <div className="flex items-center justify-between">
                                            <span>Total</span>
                                            <span className="text-xl font-bold">
                                                ${total.toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="relative w-full py-3 pl-12 pr-4 bg-primary-gray rounded-full">
                                                <input type="text" placeholder="Add promo code" className="text-sm" />
                                                <Image 
                                                    src={'/discount.svg'}
                                                    width={20}
                                                    height={20}
                                                    alt="discount icon"
                                                    className="absolute top-1/2 -translate-y-1/2 left-4"
                                                />
                                            </div>
                                            <button className="py-3 px-6 bg-black text-white rounded-full">
                                                Apply
                                            </button>
                                        </div>
                                        <button className="flex items-center justify-center gap-2 py-4 bg-black text-white rounded-full group cursor-pointer">
                                            Go to Checkout
                                            <Image 
                                                src={'/white-arrow-right.svg'}
                                                width={20}
                                                height={20}
                                                alt="arrow right icon"
                                                className="group-hover:translate-x-1 transition-transform duration-300"
                                            />
                                        </button>
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;
