import Breadcrumbs from '@/components/common/Breadcrumbs';
import ProductDatas from '@/components/productDetail/ProductDatas';
import ProductImages from '@/components/productDetail/ProductImages';
import ProductTabs from '@/components/productDetail/ProductTabs';
import RelatedProducts from '@/components/productDetail/RelatedProducts';
import React from 'react';

const getProduct = async (id) => {
  const res = await fetch(`https://dummyjson.com/products/${id}` , {next: {revalidate: 60}});
  return res.json();
};

const ProductDetailPage = async ({ params }) => {
  const product = await getProduct(params.id);
  const {
    title,
    rating,
    description,
    price,
    discountPercentage,
    reviews = [],
    images = [],
    thumbnail,
  } = product;

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/' },
    { label: title },
];

  return (
    <div className="font-Satoshi custom-container">
        {/* TOP */}
        {/* BREADCRUMBS */}
        <div className='py-4'>
            <Breadcrumbs items={crumbs}/>
        </div>
        <div className='flex flex-col justify-center md:flex-row gap-6 md:gap-8'>
            {/* IMAGES */}
            <div className='md:w-3/5'>
                <ProductImages images={images.slice(0, 3)} />
            </div>
            {/* DATAS */}
            <div className='md:w-1/2'>
                <ProductDatas name={title} price={price} discount={discountPercentage} stars={rating}  description={description} thumbnail={thumbnail}/>
            </div>
        </div>
        {/* MIDDLE */}
        <div>
            <ProductTabs reviews={reviews}/>
        </div>
        {/* BOTTOM */}
        <div>
          <RelatedProducts category={product.category} currentId={product.id}/>
        </div>
    </div>
  );
};

export default ProductDetailPage;
