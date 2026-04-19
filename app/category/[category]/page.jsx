import Image from "next/image";

import Filters from "@/components/categoryPage/Filters";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Pagination from "@/components/categoryPage/Pagination";
import ProductCard from "@/components/categoryPage/ProductCard";

const categoryApiMap = {
    Casual: "mens-shirts",
    Formal: "womens-dresses",
    Party: "womens-jewellery",
    Gym: "sunglasses",
};

const getCategoryProduct = async (slug) => {
    const apiCategory = categoryApiMap[slug];
    const res = await fetch(`https://dummyjson.com/products/category/${apiCategory}` , { next: { revalidate: 60 } });

    return res.json()
}

const CategoryPage = async ({ params }) => {

    const crumbs = [
        { label: 'Home', href: '/' },
        { label: 'Shop', href: '/' },
        { label: decodeURIComponent(params.category).replace(/-/g, ' ') },
    ];

    const {category} = params;
    const data = await getCategoryProduct(category)
    return (
        <div className="custom-container relative font-Satoshi pt-4">
            <div className="flex flex-col items-start justify-center gap-4">
                <Breadcrumbs items={crumbs} />
                <div className="w-full flex items-center justify-between min-[940px]:items-start min-[940px]:flex-row-reverse min-[940px]:gap-4">
                    <div className="lg:w-full w-full flex flex-col gap-6">
                        {/* TOP */}
                        <div className="w-full flex items-start min-[940px]:w-full min-[940px]:justify-between min-[940px]:flex-row-reverse min-[940px]:gap-4 relative">
                            <div className="min-[940px]:w-full w-full flex flex-col gap-4">
                                <div className="flex items-center min-[940px]:justify-between gap-2">
                                    <h1 className="font-bold text-2xl min-[940px]:text-3xl">{category}</h1>
                                    <div className="min-[940px]:flex min-[940px]:items-center min-[940px]:gap-2">
                                        <p className="text-sm min-[940px]:text-base text-black/60 font-medium">Showing 1-10 of 100 Products</p>
                                        <div className="items-center gap-1 font-light hidden min-[940px]:flex">
                                            Sort By:
                                            <div className="flex items-center gap-2 text-black font-semibold">
                                                Most Popular
                                                <Image 
                                                    src={'/arrow-down.svg'}
                                                    width={12}
                                                    height={12}
                                                    alt="arrow down icon"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* MIDDLE */}
                                <div className="w-full grid grid-cols-2 min-[668px]:grid-cols-3 gap-4 pb-8 border-b border-black/10">
                                    {
                                        data.products.map((product) => (
                                            <ProductCard
                                                key={product.id}
                                                productId={product.id}
                                                img={product.thumbnail}
                                                name={product.title}
                                                stars={product.rating}
                                                price={product.price}
                                                discount={product.discountPercentage}
                                            />
                                        ))
                                    }
                                </div>
                                <div className="pt-2">
                                    <Pagination />
                                </div>
                            </div>
                            <div>
                                <Filters />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Title */}
            {/* <div className="mb-8">
                <Title text={category.toUpperCase()} />
            </div> */}
    
            {/* Product Grid */}
            {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.products.map((product) => (
                    <ProductCard
                    key={product.id}
                    productId={product.id}
                    img={product.thumbnail}
                    name={product.title}
                    stars={product.rating}
                    price={product.price}
                    discount={product.discountPercentage}
                    />
                ))}
            </div> */}
        </div>
    );
}

export default CategoryPage;