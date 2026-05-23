import  { useContext } from "react";
import MyContext from "./MyContext";
import CartPageHeader from "./CartPageHeader";
import CardForCart from "./CardForCart";
import cartImg from "../assets/cart.png";

const Cart = () => {
  const { addedProducts } =useContext(MyContext);
  const subtotal = addedProducts.reduce(
      (acc, p) =>
        acc + p.price * p.quantity,
      0
    )
    .toFixed(2);

  const totalQuantity =addedProducts.reduce(
      (acc, p) =>
        acc + p.quantity,
      0
    );

  return (
    <div>
      <CartPageHeader />
      <div className="cart-page">
        {
          addedProducts.length === 0 ? (
            <div className="empty">
              <img src={cartImg} alt="" className="empty-cart-img"/>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {addedProducts.map((product) => (
                    <CardForCart key={product.id} product={product}
                    />
                  )
                )}

              </div>
              <div className="cart-summary">
                <div className="row">
                  <span className="label">SUBTOTAL:</span>
                  <span className="value">${subtotal}</span>
                </div>
                <div className="row">
                  <span className="label">TOTAL QUANTITY:</span>
                  <span className="value">{totalQuantity}</span>
                </div>
                <div className="row">
                  <span className="label">SHIPPING:</span>
                  <span className=" free">FREE</span>
                </div>
                <div className=" total-row">
                  <span className="total-label">TOTAL:</span>
                  <span className="subtotal">${subtotal}</span>
                </div>
              </div>
            </>
          )
        }
      </div>
    </div>
  );
};

export default Cart;