import Image from "next/image";

const Copyright = () => {
    return (
        <div className="font-Satoshi flex flex-col justify-center items-center gap-4 -translate-y-32 md:-translate-y-20 md:flex-row md:justify-between">
            <div className="text-sm text-black/60">
                <span>Shop.co © 2000-2021, All rights reserved</span>
            </div>
            <div className="flex justify-center items-center">
                <Image 
                    src={'/visa.png'}
                    width={55}
                    height={55}
                    alt="visa"
                />
                <Image 
                    src={'/Badge.png'}
                    width={55}
                    height={55}
                    alt="visa"
                />
                <Image 
                    src={'/paypal.png'}
                    width={55}
                    height={55}
                    alt="visa"
                />
                <Image 
                    src={'/applepay.png'}
                    width={55}
                    height={55}
                    alt="visa"
                />
                <Image 
                    src={'/googlepay.png'}
                    width={55}
                    height={55}
                    alt="visa"
                />
            </div>
        </div>
    );
}

export default Copyright;