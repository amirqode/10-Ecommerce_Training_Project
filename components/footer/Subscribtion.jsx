import Image from "next/image";

const Subscribtion = () => {
    return (
        <div className="px-6 md:px-16 pt-10 pb-8 -translate-y-40 md:-translate-y-28 bg-black text-white flex flex-col items-start justify-center md:flex-row md:items-center md:justify-between gap-8 rounded-3xl">
            {/* TEXT */}
            <div>
                <h1 className="font-Satoshi font-black text-4xl">STAY UPTO DATE ABOUT <br className="hidden sm:flex"/> OUR LATEST OFFERS</h1>
            </div>
            {/* INPUT */}
            <form className="w-full md:w-[349px] flex flex-col items-start justify-center gap-4">
                <div className="py-3 px-6 w-full relative bg-white rounded-full">
                    <Image 
                        src={'/message.svg'}
                        width={20}
                        height={20}
                        alt="message icon"
                        className="absolute top-1/2 -translate-y-1/2 left-4"
                    />
                    <input type="text" className="w-full bg-transparent text-black pl-7 placeholder:text-black/40" placeholder="Enter your email address" />
                </div>
                <div className="flex w-full mx-auto justify-center items-center">
                    <button className="py-3 px-6 w-full flex justify-center items-center sm:px-16 bg-white text-black font-semibold border border-black/10 rounded-full cursor-pointer">
                        Subscribe to Newsletter
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Subscribtion;