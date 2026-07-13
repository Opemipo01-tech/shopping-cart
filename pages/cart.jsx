import { useOutletContext } from "react-router";
import "./cart.css"


function Cart() {
  const { cart,handleRemoveFromCart,increaseQuantity,decreaseQuantity } = useOutletContext();

  if (cart.length === 0) {
    return <div className="emptyCart"><h2 className="emptyCart-heading">Your Cart is empty.</h2></div>;
  }

  const subtotal = cart.reduce((total, item) => {
  return total + item.product.price * item.quantity;
}, 0);



  return (
<>
  <main>
    <section>
            <div className="cart-container">
      {cart.map((item) => (
        <div className="cart-item" key={item.product.id}>
          <img
            src={item.product.image}
            alt={item.product.title}
            className="cart-item-image"
          />

          <div className="cart-item-details">
            <h3>{item.product.title}</h3>
            <p>Price: ${item.product.price}</p>
            <p>Quantity: {item.quantity}</p>
            <p>
              Subtotal: $
              {(item.product.price * item.quantity).toFixed(2)}
            </p>
            <div className="cartControls">
          <div className="quantity-controls">
        <button className="quantity-btn" onClick={() => decreaseQuantity(item.product)}>-</button>
        <input type="number" min="1" value={item.quantity} />
        <button className="quantity-btn" onClick={() => increaseQuantity(item.product)}>+</button>
      </div>
      <div>
        <button className="removeBtn" onClick={() => {handleRemoveFromCart(item.product)}}>Remove Item</button> 
      </div>
            </div>
          </div>
        </div>
      ))}
    </div>

       <div className="cart-summary">
      <h2>Order Summary</h2>

      <div className="summary-row total">
        <span>Total</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="btns">
      <button className="checkoutBtn"> Complete Order</button>
      </div>

    </div>
    </section>
  </main>
</>
  );
}

export default Cart;