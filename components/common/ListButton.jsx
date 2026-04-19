import Link from "next/link";

const ListButton = ({url}) => {
    return (
        <Link href={url} className="flex w-full mx-auto justify-center items-center group">
            <button className="py-3 px-6 w-full sm:w-[218px] flex justify-center items-center sm:px-16 bg-transparent font-semibold border border-black/10 rounded-full group-hover:scale-105 transition-all duration-300 group-hover:bg-black group-hover:text-white cursor-pointer">
                View All
            </button>
        </Link>
    );
}

export default ListButton;