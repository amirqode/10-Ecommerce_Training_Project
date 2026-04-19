import Image from "next/image";

const Comment = ({ rating, name, description, date }) => {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Define the total number of stars (5)
  const totalStars = 5;

  return (
    <div className="font-Satoshi w-full h-[15rem] flex flex-col items-start justify-between p-6 border border-black/10 rounded-3xl">
      
      <div className="w-full flex flex-col justify-start">
        <div className="flex items-center gap-1.5 mb-4">
            {Array.from({ length: totalStars }).map((_, index) => (
                <Image
                    key={index}
                    src="/star.png"
                    width={20}
                    height={20}
                    alt="star"
                />
            ))}
        </div>
        <div className="w-full flex items-center justify-between gap-1.5 mb-2">
            <div className="flex items-center gap-1.5">
                <h4 className="font-semibold">{name}</h4>
                <Image src={"/tik.png"} width={15} height={15} alt="tik image" />
            </div>
            <Image 
                src={'/more.svg'}
                width={20}
                height={20}
                alt="more icon"
            />
        </div>
        <p className="text-sm md:text-base text-black/60">"{description}"</p>
      </div>
      <span className="text-sm md:text-base text-black/60 font-medium">
        Posted on {formattedDate}
      </span>
    </div>
  );
};

export default Comment;
