import Image from "next/image";

const TopPart = ({ onPrev, onNext }) => {
    return (
        <>
            <h4 className="font-Satoshi font-black text-4xl">OUR HAPPY CUSTOMERS</h4>
            <div className="flex items-center">
                <Image
                    src={'/arrow-left.svg'}
                    width={20}
                    height={20}
                    alt="arrow left"
                    className="-translate-x-6 cursor-pointer"
                    onClick={onPrev}
                />
                <Image
                    src={'/arrow-right.svg'}
                    width={20}
                    height={20}
                    alt="arrow right"
                    className="cursor-pointer"
                    onClick={onNext}
                />
            </div>
        </>
    );
};

export default TopPart;