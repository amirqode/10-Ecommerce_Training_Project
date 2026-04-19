import Title from "../common/Title";
import ProductCard from "../common/ProductCard";

const getRelatedProducts = async (category , currentId) => {
    const res = await fetch(`https://dummyjson.com/products/category/${category}` , { next: {revalidate: 60}, });

    const data = await res.json()

    return data.products.filter((product) => product.id !== currentId)
}

const RelatedProducts = async ({category, currentId}) => {

    const related = await getRelatedProducts(category , currentId)

    return (
        <div className="py-4">
            <Title text={'YOU MIGHT ALSO LIKE'}/>
            {/* PRODUCT LIST */}
            <div className="flex justify-start min-[888px]:justify-center gap-4 overflow-scroll product-list-scroll mb-8">
                {
                    related.map((product) => (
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
        </div>
    );
}

export default RelatedProducts;