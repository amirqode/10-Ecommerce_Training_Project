import Link from "next/link";
import Image from "next/image";

const FooterDetails = () => {
    return (
        <div className="font-Satoshi py-12 border-b border-black/10 -translate-y-38 md:-translate-y-24">
            {/* TOP */}
            <div className="flex justify-start items-center">
                {/* FOOTER LINKS */}
                <div className="flex items-center flex-col lg:flex-row gap-y-5 gap-x-24 w-full md:justify-between">
                    <div className="flex flex-col justify-between items-start gap-2 w-full lg:w-[400px] ">
                        <h1 className="font-Satoshi font-black text-3xl">SHOP.CO</h1>
                        <p className="text-black/60 text-sm">We have clothes that suits your style and which you’re proud to wear. From women to men.</p>
                        <div className="flex items-center gap-3.5 mt-4">
                            <Link href={'/'} className="size-7 bg-white flex justify-center items-center rounded-full border border-black/20">
                                <Image 
                                    src={'/twitter.svg'}
                                    width={12}
                                    height={12}
                                    alt="twitter icon"
                                    className=""
                                />
                            </Link>
                            <Link href={'/'}  className="size-7 bg-black flex justify-center items-center rounded-full">
                                <Image 
                                    src={'/facebook.svg'}
                                    width={8}
                                    height={8}
                                    alt="facebook icon"
                                />
                            </Link>
                            <Link href={'/'}  className="size-7 bg-white flex justify-center items-center rounded-full border border-black/20">
                                <Image 
                                    src={'/instagram.svg'}
                                    width={14}
                                    height={14}
                                    alt="instagram icon"
                                />
                            </Link>
                            <Link href={'/'}  className="size-7 bg-white flex justify-center items-center rounded-full border border-black/20">
                                <Image 
                                    src={'/github.svg'}
                                    width={12}
                                    height={12}
                                    alt="twitter icon"
                                />
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center justify-between w-full flex-wrap gap-y-6">
                        {/* FIRST COL */}
                        <div className="min-w-[150px] flex flex-col items-start justify-center gap-y-4">
                            <h5 className="font-semibold tracking-[.2rem]">COMPANY</h5>
                            <div className="flex flex-col items-start justify-center gap-y-3 text-sm lg:text-base text-black/60">
                                <Link href={'/'}>About</Link>
                                <Link href={'/'}>Features</Link>
                                <Link href={'/'}>Works</Link>
                                <Link href={'/'}>Career</Link>
                            </div>
                        </div>
                        {/* SECOND COL */}
                        <div className="min-w-[150px] flex flex-col items-start justify-center gap-y-4">
                            <h5 className="font-semibold tracking-[.2rem]">HELP</h5>
                            <div className="flex flex-col items-start justify-center gap-y-3 text-sm lg:text-base text-black/60">
                                <Link href={'/'}>Customer Support</Link>
                                <Link href={'/'}>Delivery Details</Link>
                                <Link href={'/'}>Terms & Conditions</Link>
                                <Link href={'/'}>Privacy Policy</Link>
                            </div>
                        </div>
                        {/* THIRD COL */}
                        <div className="min-w-[150px] flex flex-col items-start justify-center gap-y-4">
                            <h5 className="font-semibold tracking-[.2rem]">FAQ</h5>
                            <div className="flex flex-col items-start justify-center gap-y-3 text-sm lg:text-base text-black/60">
                                <Link href={'/'}>Account</Link>
                                <Link href={'/'}>Manage Deliveries</Link>
                                <Link href={'/'}>Orders</Link>
                                <Link href={'/'}>Payment</Link>
                            </div>
                        </div>
                        {/* FOURTH COL */}
                        <div className="min-w-[150px] flex flex-col items-start justify-center gap-y-4">
                            <h5 className="font-semibold tracking-[.2rem]">Resources</h5>
                            <div className="flex flex-col items-start justify-center gap-y-3 text-sm lg:text-base text-black/60">
                                <Link href={'/'}>Free eBooks</Link>
                                <Link href={'/'}>Development Turorial</Link>
                                <Link href={'/'}>How to - Blog</Link>
                                <Link href={'/'}>Youtube Playlist</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FooterDetails;