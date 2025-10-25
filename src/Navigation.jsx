import { ShoppingCart } from "lucide-react";
import "./Navigation.css";

function Navigation(props) {

    //const name = "chanu";
    //const cartCount = 0 ;
  return (
    <nav className="navbar">
      <div className="navgroup">
        <a className="navbar-brand" href="/">
        Watchsy
        </a>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
        </div>
      </div>
      <div className="cart-section">
        <div>
          <a href="/cart" className="cart-link">
            <p className="cart-count">{props.cartCount}</p>
            <div className="cart-icon">
              <ShoppingCart />
              Cart
            </div>
          </a>
        </div>
        <p>Hello....,{props.name}</p>
      </div>
    </nav>
  );
}

export default Navigation;