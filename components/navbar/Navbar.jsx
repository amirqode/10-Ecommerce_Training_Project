import NavbarLeftPart from "./NavbarLeftPart";
import NavbarRightPart from "./NavbarRightPart";


const Navbar = () => {
    return (
        <header className="bg-white sticky top-0 z-50">
            <nav className="flex py-4 justify-between items-center custom-container border-b border-black/10">
                {/* LEFT */}
                <div>
                    <NavbarLeftPart />
                </div>
                {/* RIGHT */}
                <div className="flex-1">
                    <NavbarRightPart />
                </div>
            </nav>
        </header>
    );
}

export default Navbar;