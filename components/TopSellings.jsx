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
        urls.map(url => fetch(url, { next: { revalidate: 60 } })) // ISR enabled
    );

    const data = await Promise.all(responses.map(res => res.json()));

    // Extract products from each response and merge them
    const products = data.flatMap(category => category.products);

    // Sort products by rating (highest first) and take the top 4
    const sortedProducts = products
        .filter(product => product.rating) // Ensure the product has a rating
        .sort((a, b) => b.rating - a.rating) // Sort descending by rating
        .slice(0, 4); // Take the first 4

    return sortedProducts;
};

const TopSellings = async () => {
    const data = await getData();

    return (
        <div className="py-12 custom-container">
            <Title text={'TOP SELLINGS'} />

            {/* PRODUCT LIST */}
            <div className="flex justify-start min-[888px]:justify-center gap-4 overflow-scroll product-list-scroll mb-8">
                {
                    data.map((product) => (
                        <ProductCard 
                            key={product.id} 
                            img={product.thumbnail}
                            productId={product.id} 
                            name={product.title} 
                            stars={product.rating} 
                            price={product.price} 
                            discount={product.discountPercentage}
                        />
                    ))
                }
            </div>

            <div>
                <ListButton url={'/'} />
            </div>
        </div>
    );
};

export default TopSellings;
