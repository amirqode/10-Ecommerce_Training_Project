import Title from "../common/Title";
import CategoryCard from "./CategoryCard";

const Categories = () => {
    return (
        <div className="custom-container">
            <div className="py-8 md:py-12 bg-primary-gray rounded-3xl flex flex-col md:gap-y-8">
                <Title text={'BROWSE BY DRESS STYLE'} />
                <div className="grid grid-rows-2 gap-5 px-8">
                    <div className="grid grid-cols-1 md:grid-cols-7 gap-5">
                        {/* CARD 1 - 2 cols */}
                        <CategoryCard title={'Casual'} img={'/casual-category.png'} url={'/category/Casual'} colSpan={3} />
                        {/* CARD 2 - 3 cols */}
                        <CategoryCard title={'Formal'} img={'/formal-category.png'} url={'/category/Formal'} colSpan={4} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-7 gap-5">
                        {/* CARD 3 - 3 cols */}
                        <CategoryCard title={'Party'} img={'/party-category.png'} url={'/category/Party'} colSpan={4} />
                        {/* CARD 4 - 2 cols */}
                        <CategoryCard title={'Gym'} img={'/gym-category.png'} url={'/category/Gym'} colSpan={3} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Categories;
