import { useContext } from "react";
import { Link } from "react-router-dom";
import MyContext from "./MyContext";
import { FontAwesomeIcon }from "@fortawesome/react-fontawesome";
import { faAnglesLeft  }from "@fortawesome/free-solid-svg-icons";
const Header = () => {
  const { productCount } =useContext(MyContext);
  return (
    <header className="header">
      <div className="header-logo">Logo </div>
      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/">About </Link>
        <Link to="/">Shop</Link>
      </nav>

      <Link to="/" className="cart-btn">
        <FontAwesomeIcon icon={faAnglesLeft}/>
        <span className="cart-text">Previous </span>

        {
          productCount > 0 && (
            <span className="cart-count">{productCount}</span>
          )
        }
      </Link>
    </header>
  );
};

export default Header;


