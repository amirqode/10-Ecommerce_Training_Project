import Link from "next/link";

const CategoryCard = ({ img, title, url, colSpan }) => {

    const colSpanClasses = {
        1: 'md:col-span-1',
        2: 'md:col-span-2',
        3: 'md:col-span-3',
        4: 'md:col-span-4',
        5: 'md:col-span-5',
        6: 'md:col-span-6',
        7: 'md:col-span-7'
    };

    return (
        <div className={`col-span-1 ${colSpanClasses[colSpan] || colSpanClasses[1]}`}>
            <Link 
                href={url} 
                className="bg-primary-gray flex w-full px-[24px] py-[16px] h-[190px] md:h-[289px] relative rounded-2xl font-Satoshi bg-cover bg-right-top"
                style={{ backgroundImage: `url(${img})` }}
            >
                <div>
                    <h4 className="text-2xl font-bold">{title}</h4>
                </div>
            </Link>
        </div>
    );
}

export default CategoryCard;