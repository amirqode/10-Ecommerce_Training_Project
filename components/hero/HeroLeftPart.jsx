import Link from "next/link";

const HeroLeftPart = () => {
    return (
        <div className="font-Satoshi pt-10 flex flex-col lg:h-full lg:pt-0 lg:gap-y-10">
            {/* TOP */}
            <div className="flex flex-col justify-center items-start gap-4 lg:gap-6">
                <h1 className="text-4xl lg:text-5xl font-extrabold">FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE</h1>
                <p className="text-sm text-black/60">Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</p>
                <Link href={'/'} className="w-full">
                    <button className="w-full bg-black text-white py-4 px-16 md:py-3 rounded-full cursor-pointer hover:scale-95 transition-transform duration-500 md:w-fit">Shop Now</button>
                </Link>
            </div>
            {/* BOTTOM */}
            <div className="flex flex-col flex-wrap md:flex-row justify-center md:justify-start gap-6 mt-6">
                <div className="flex justify-center items-center">
                    <div className="pr-8 border-r border-black/10">
                        <h4 className="font-bold text-3xl">200+</h4>
                        <span className="text-sm text-nowrap text-black/60">International Brands</span>
                    </div>
                    <div className="pl-8 md:pr-8 md:border-r border-black/10">
                        <h4 className="font-bold text-3xl">2,000+</h4>
                        <span className="text-sm text-nowrap text-black/60">High-Quality Products</span>
                    </div>
                </div>
                <div className=" flex flex-col justify-center items-start mx-auto md:mx-0 ">
                    <h4 className="font-bold text-3xl">30,000+</h4>
                    <span className="text-sm text-nowrap text-black/60">Happy Customers</span>
                </div>
            </div>
        </div>
    );
}

export default HeroLeftPart;