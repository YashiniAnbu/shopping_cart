import React, { useContext, useState } from "react";
import MyContext from "./MyContext";
const CardForCart = ({ product }) => {
  const { updateProductQuantity } = useContext(MyContext);
  const [inputQty, setInputQty] = useState(product.quantity);
  const [showInput, setShowInput] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const MAX_QUANTITY = 500;

  const handleSelectChange = (e) => {
    const value = Number(e.target.value);
    setShowWarning(false);
    if (value < 10) {
      setShowInput(false);
      setInputQty(value);
      updateProductQuantity(value, product.id);
    } else {
      setShowInput(true);
      setInputQty(10);
      updateProductQuantity(10, product.id);
    }
  };

  const handleUpdate = () => {
    if (inputQty === "")
       return;
    if (
      Number(inputQty) > MAX_QUANTITY ||
      Number(inputQty) < 1
    ) {
      setInputQty(1);
      setShowInput(false);
      updateProductQuantity(1, product.id);
      setShowWarning(true);
      return;
    }

    setShowWarning(false);
    updateProductQuantity(
      Number(inputQty),
      product.id
    );
  };

  const total = (
    product.price * product.quantity
  ).toFixed(2);

  return (
    <div className="cart-item">
      <div className="cart-item-img">
        <img src={product.image} alt=""/>
      </div>
     <div className="item-info">
        <h3 className="item-title">{product.title}</h3>
        <p className="item-status"> In Stock</p>
        <div className="item-qty">
          {
            !showInput ? (
              <select
                value={product.quantity}
                onChange={handleSelectChange}
                className="qty-select"
              >
                {
                  [1,2,3,4,5,6,7,8,9].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))
                }
                <option value={10}>10+ </option>
              </select>
            ) : (
              <>
                <input
                  type="number"
                  min="1"
                  placeholder="Enter quantity"
                  value={inputQty}
                  onChange={(e) =>
                    setInputQty(e.target.value)
                  }
                  className="qty-input"
                />
                <button  className="update-btn"
                  onClick={handleUpdate}>
                  Update
                </button>
              </>
            )
          }
        </div>
      </div>
      <div className="cart-price">
        <span className="item-price">${product.price}</span>
        <div className="item-total">
          <span className="label">Total:</span>
          <span className="value">${total}</span>
        </div>
        {
          showWarning && (
            <p className="stock-msg">
              Only 500 quantity available.
            </p>
          )
        }
      </div>
    </div>
  );
};

export default CardForCart;