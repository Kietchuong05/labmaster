import side1 from "../assets/images/slides/slide1.png";
import side2 from "../assets/images/slides/slide2.png";
const bannerModules = import.meta.glob(
  "../assets/images/banners/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  }
);

export const banners = Object.values(bannerModules) as string[];

export const sideBanners = [side1, side2];