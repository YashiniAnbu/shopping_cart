import  { useContext } from "react";
import MyContext from "./MyContext";
const Card = ({ product }) => {

  const {addProductToCart,removeProductFromCart,addedProducts} = useContext(MyContext);
  const isAdded = addedProducts.find((p) => p.id === product.id);

  return (
    <div className="card">
      <div className="card-img-wrapper">
        <img
          src={product.image} className="card-img"/>
      </div>

      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <p className="card-category">{product.category}</p>
        <div className="card-footer">
          <span className="card-price">${product.price}</span>
          {
            isAdded ? (
              <button className="remove-btn" 
                  onClick={() =>removeProductFromCart(product.id)
                  }>Remove from cart
              </button>

            ) : (
              <button className="card-btn"
                onClick={() =>addProductToCart(product)
                }> Add to Cart
              </button>
            )
          }

        </div>
      </div>
    </div>
  );
};

export default Card;