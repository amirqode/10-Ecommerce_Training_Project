import ListButton from "./common/ListButton";
import ProductCard from "./common/ProductCard";
import Title from "./common/Title";

const getData = async () => {
    const urls = [
        'https://dummyjson.com/products/category/mens-shirts',
        'https://dummyjson.com/products/category/womens-dresses',
        'https://dummyjson.com/products/category/womens-jewellery',
        'https://dummyjson.com/products/category/sunglasses'
    ];

    const responses = await Promise.all(
        urls.map(url => fetch(url, { next: { revalidate: 60 } }))
    );

    const data = await Promise.all(responses.map(res => res.json()));

    // Extract products from each response and merge them
    const products = data.flatMap(category => category.products);

    // Sort products by createdAt date (newest first) and take the top 4
    const sortedProducts = products
        .filter(product => product.meta?.createdAt) // Ensure the product has a createdAt date
        .sort((a, b) => new Date(b.meta.createdAt) - new Date(a.meta.createdAt)) // Sort descending
        .slice(0, 4); // Take the first 4

    return sortedProducts;
};




const NewArrivals = async () => {

    const data = await getData()
    console.log(data);
    

    return (
        <div className="py-12 custom-container border-b border-black/10">
            <Title text={'NEW ARRIVALS'}/>

            {/* PRODUCT LIST */}
            <div className="flex justify-start min-[888px]:justify-center gap-4 overflow-scroll product-list-scroll mb-8">
                {
                    data.map((data) => (
                        <ProductCard
                            key={data.id}
                            productId={data.id}
                            img={data.thumbnail}
                            name={data.title}
                            stars={data.rating}
                            price={data.price}
                            discount={data.discountPercentage}
                            />

                    ))
                }
            </div>
            <div>
                <ListButton url={'/'}/>
            </div>
        </div>
    );
}

export default NewArrivals;