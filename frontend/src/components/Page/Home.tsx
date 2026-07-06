import Navbar from "../layout/Navbar/Navbar";
import Banner from "../layout/banner/banner";
import ProductSection from "./Products/product";

function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <ProductSection />
    </>
  );
}

export default Home;