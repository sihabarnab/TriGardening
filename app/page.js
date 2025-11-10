import HeroSlider from "./section/HeroSlider";
import Category from "./section/Category";
import FeatureProduct from "./section/FeatureProduct";
import PopularProduct from "./section/PopularProduct";
import PlantClinic from "./section/PlantClinic";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Category />
      <FeatureProduct />
      <PopularProduct />
      <PlantClinic />
    </>
  );
}
