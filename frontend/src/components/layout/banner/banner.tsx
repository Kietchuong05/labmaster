import { useEffect, useState } from "react";
import { banners, sideBanners } from "../../../Data/banner";
import "./banner.css";

function Banner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="banner">

      {/* Banner chính */}
      <div className="banner-main">
        <img
          src={banners[index]}
          alt={`Banner ${index + 1}`}
          className="banner-image"
        />
      </div>

      {/* Banner phụ */}
      <div className="banner-side">

        <img
          src={sideBanners[0]}
          alt="Banner phụ 1"
        />

        <img
          src={sideBanners[1]}
          alt="Banner phụ 2"
        />

      </div>

    </section>
  );
}

export default Banner;