import { useState } from "react"
import "./productCard.css"

function ProductCard({product,addToCart}){
const [quantity,setQuantity] = useState(1);

function incrementQuantity(){
    setQuantity(prev => prev + 1);
}
function decrementQuantity(){
    setQuantity(prev => prev > 0 ? prev - 1 : prev);
}
function handleInputChange(e) {
    setQuantity(parseInt(e.target.value))
}

return(

    <div className="product-card">
               <div className="img-wrapper">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-description">
        <div className="title-wrapper">
          <h2>{product.title}</h2>
          <p>${product.price}</p>
        </div>
      </div>
      <div className="quantity-controls">
        <button className="quantity-btn" onClick={decrementQuantity}>-</button>
        <input type="number" min="1" value={quantity} onChange={handleInputChange } />
        <button className="quantity-btn" onClick={incrementQuantity}>+</button>
      </div>
      <button className="add-to-cart-btn" onClick={() => addToCart(product,quantity)}>Add to Cart</button>
    </div>
)
}


export default ProductCard