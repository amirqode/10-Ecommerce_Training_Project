import HeroLeftPart from "./HeroLeftPart";
import HeroRightPart from "./HeroRightPart";

const Hero = () => {
    return (
        <div className="bg-primary-gray overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 custom-container gap-y-6 md:items-center">
                {/* Left */}
                <div className="w-full">
                    <HeroLeftPart />
                </div>
                {/* Right */}
                <div className="relative w-full h-full overflow-hidden">
                    <HeroRightPart />
                </div>
            </div>
        </div>
    );
}

export default Hero;