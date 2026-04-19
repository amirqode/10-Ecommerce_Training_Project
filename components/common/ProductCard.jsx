import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ img, name, stars, price, discount, productId  }) => {
  // Function to generate star images based on the stars value
  const renderStars = () => {
    if (stars == null || stars === "") {
      return null;
    }

    const fullStars = Math.floor(stars);
    const hasHalfStar = stars % 1 !== 0;
    const totalStars = [];

    for (let i = 0; i < fullStars; i++) {
      totalStars.push(
        <Image
          key={`full-star-${i}`}
          src="/star.png"
          width={14}
          height={14}
          alt=""
        />
      );
    }

    if (hasHalfStar) {
      totalStars.push(
        <Image
          key="half-star"
          src="/half-star.png"
          width={7}
          height={7}
          alt=""
        />
      );
    }

    return totalStars;
  };

  // Calculate the original price before discount
  const oldPrice = discount > 0 ? (price / (1 - discount / 100)).toFixed(2) : null;

  return (
    <Link href={`/product/${productId}`} className="font-Satoshi w-[198px] min-[888px]:w-[205px] min-[1040px]:w-[250px]  min-[1178px]:w-[290px] shrink-0 flex flex-col justify-center items-start gap-2 group">
      {/* PRODUCT IMAGE */}
      <div className="w-full h-[200px] min-[888px]:h-[213px] min-[1040px]:h-[258px] min-[1178px]:h-[298px] bg-primary-gray rounded-2xl">
        <Image
          src={img}
          width={100}
          height={100}
          alt={`${name} image`}
          className="size-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      {/* PRODUCT INFORMATION */}
      <div className="flex flex-col justify-center gap-1">
        <h4 className="font-bold text-sm min-[888px]:text-base truncate capitalize">{name}</h4>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {renderStars()}
          </div>
          <span className="text-sm">{stars ? `${(Math.floor(stars * 10) / 10).toFixed(1)}/5` : ''}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-[16px] min-[888px]:text-lg">${price}</span>
          {discount > 0 && oldPrice && (
            <div className="flex items-center gap-2">
              <span className="font-bold text-[16px] min-[888px]:text-lg text-black/40 line-through">${oldPrice}</span>
              <div className="py-1 px-3 text-xs bg-rose-100 rounded-full text-rose-500 font-medium">
                <span>-{Math.floor(discount)}%</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
