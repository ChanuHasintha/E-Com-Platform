import "./Hero.css";
import img1 from "./image/img.jpeg";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <span className="discount-badge">WEEKLY OFFERS</span>
          <h1 className="h1-font">Elegance Reimagined...</h1>
          <h4 className="h4-font">
            Shop your best choice.. For easy buy best and latest amat watch . Join with us and enjoy your elegant choice.</h4>
          
          
         
          <a to="/shop" className="shop-now-btn">
           Shop Now
          </a>
        </div>
        <div className="hero-image-container">
          <img
            src={img1}
            alt=""
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;