import Image from "next/image";
import Link from "next/link";

const NavbarLeftPart = () => {
    return (
        <>
            <div className="flex gap-x-3">
                <Image 
                src={'/menu.svg'}
                width={23}
                height={23}
                alt="menu"
                className="cursor-pointer md:hidden"
                />
                <Link href={'/'} className="text-2xl font-black">SHOP.CO</Link>
                <ul className="font-Satoshi justify-center items-center space-x-6 ml-6 mr-8 hidden md:flex">
                    <li>
                        <Link href={'/'} className="flex justify-center items-center gap-x-1">
                            Shop <Image src={'/arrow-down.svg'} width={13} height={13} alt=""/>
                        </Link>
                    </li>
                    <li>
                        <Link href={'/'}>On Sale</Link>
                    </li>
                    <li>
                        <Link href={'/'}>New Arrivals</Link>
                    </li>
                    <li>
                        <Link href={'/'}>Brands</Link>
                    </li>
                </ul>
            </div>
        </>
    );
}

export default NavbarLeftPart;