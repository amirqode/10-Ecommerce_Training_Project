import Image from "next/image";

const HeroRightPart = () => {
    return (
        <div className="relative w-full h-full ">
            <Image 
                src="/hero.jpg" 
                alt="Fashion Models"
                width={1300} 
                height={1300} 
                className="w-full h-full scale-110 md:scale-100 max-w-[30rem] md:max-w-full mx-auto"
            />
            <Image 
                src={'/big-shape.png'}
                width={80}
                height={80}
                alt="shabe image"
                className="absolute top-12 right-4"
            />
            <Image 
                src={'/small-shape.png'}
                width={50}
                height={50}
                alt="small shape"
                className="absolute top-[11.5rem] left-6"
            />
        </div>
    );
}

export default HeroRightPart;