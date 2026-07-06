import logo from "../../../assets/images/menuImages/logo_240.png";
import "./navbar.css";
import { BiChevronDown, BiSearch, BiMenu, BiX } from "react-icons/bi";

import { menu } from "../../../Data/menu";
import { useState } from "react";
function navbar() {
  const [currentImage, setCurrentImage] = useState(menu[0].children![0].image);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav>
        <ul className="menu">
          <div className="nav-logo">
            <a href="#">
              <img src={logo} alt="logo" />
            </a>
          </div>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            {menu.map((item) => (
              <li key={item.id} className={item.children ? "dropdown" : ""}>
                <a href={item.link ?? "#"}>
                  <a href={item.link ?? "#"} className="menu-link">
                    <span>{item.title}</span>

                    {item.children && <BiChevronDown className="arrow-icon" />}
                  </a>
                </a>

                {item.children && (
                  <div className="dropdown-menu">
                    <div className="dropdown-left">
                      {item.children.map((service) => (
                        <a
                          key={service.id}
                          href={service.link}
                          className="dropdown-item"
                          onMouseEnter={() => setCurrentImage(service.image)}
                        >
                          {service.title}
                        </a>
                      ))}
                    </div>

                    <div className="dropdown-right">
                      <img src={currentImage} alt="service" />
                    </div>
                  </div>
                )}
              </li>
            ))}
          </div>

          <div className="nav-search">
            <input type="text" placeholder="Tìm kiếm..." />

            <button className="search-button" type="submit">
              <BiSearch size={20} />
            </button>
          </div>
          <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <BiX size={32} /> : <BiMenu size={32} />}
          </div>
        </ul>
      </nav>
    </>
  );
}

export default navbar;
