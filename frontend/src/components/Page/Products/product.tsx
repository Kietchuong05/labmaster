import { useState } from "react";
import { categories, products } from "../../../Data/products";
import Button from "../../../components/common/Button/button";
import Card from "../../../components/common/Card/card";
import "./product.css";

function Product() {
  const [activeCategory, setActiveCategory] = useState(categories[0].name);

  const filteredProducts = products.filter(
    (item) => item.category === activeCategory,
  );
  const randomProducts = [...filteredProducts]
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);
  return (
    <section className="product-section">
      <div className="section-title">
        <h2>Danh mục sản phẩm</h2>
        <p>Chọn nhóm sản phẩm để xem các thiết bị liên quan</p>
      </div>

      {/* Danh mục */}

      <div className="category-grid">
        {categories.map((category) => (
          <div
            key={category.id}
            className={`category-card ${
              activeCategory === category.name ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category.name)}
          >
            <img src={category.image} alt={category.name} />

            <div className="category-overlay">
              <h3>{category.name}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Sản phẩm */}

      <div className="product-title">
        <div className="product-title-left">
          <h2>{activeCategory}</h2>

          <p className="product-count">
            Hiện có <span>{filteredProducts.length}</span> sản phẩm
          </p>
        </div>

        <Button
          text="Xem tất cả"
          variant="outline"
          onClick={() => {
            console.log("Xem tất cả");
          }}
        />
      </div>

      <div className="product-grid">
        {randomProducts.map((item) => (
          <Card key={item.id} image={item.image} title={item.name}>
            <Button 
              text="Xem chi tiết"
              variant="primary"
              onClick={() => {
                console.log(item.id);
              }}
            />
          </Card>
        ))}
      </div>
    </section>
  );
}

export default Product;
