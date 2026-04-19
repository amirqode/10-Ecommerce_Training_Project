import Image from "next/image";

const Brands = () => {
    return (
        <div className="w-full bg-black py-8">
            <div className="custom-container flex flex-wrap justify-center lg:justify-between gap-6">
                <Image 
                    src={'/versace-logo.png'}
                    width={170}
                    height={120}
                    alt="versace logo"
                    className="object-contain"
                    unoptimized
                />
                <Image 
                    src={'/zara-logo.png'}
                    width={120}
                    height={120}
                    alt="zara logo"
                    className="object-contain"
                    unoptimized
                />
                <Image 
                    src={'/gucci-logo.png'}
                    width={170}
                    height={120}
                    alt="gucci logo"
                    className="object-contain"
                    unoptimized
                />
                <Image 
                    src={'/prada-logo.png'}
                    width={170}
                    height={120}
                    alt="prada logo"
                    className="object-contain"
                    unoptimized
                />
                <Image 
                    src={'/calvin-logo.png'}
                    width={170}
                    height={120}
                    alt="calvin logo"
                    className="object-contain"
                    unoptimized
                />
            </div>
        </div>
    );
}

export default Brands;