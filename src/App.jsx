import { useState } from "react"
import { Outlet } from "react-router"
import Header from "../components/header";
import Footer from "../components/footer";

function App() {
   const [cart,setCart] = useState([]);

   function addToCart(product,quantity){
     setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(item => item.product.id === product.id);
      if(existingIndex > -1){
        const newCart = [...prevCart];

        newCart[existingIndex] = {...newCart[existingIndex],
        quantity: newCart[existingIndex].quantity + quantity,
      };
        return newCart;
      }

      return [...prevCart,{product,quantity},]
     })
   }

   function increaseQuantity(product) {
  setCart((prevCart) => {
    const newCart = [...prevCart];

    const existingIndex = newCart.findIndex(
      (item) => item.product.id === product.id
    );

    if (existingIndex !== -1) {
      newCart[existingIndex] = {
        ...newCart[existingIndex],
        quantity: newCart[existingIndex].quantity + 1,
      };
    }

    return newCart;
  });
}

function decreaseQuantity(product) {
  setCart((prevCart) => {
    const newCart = [...prevCart];

    const existingIndex = newCart.findIndex(
      (item) => item.product.id === product.id
    );

    
    if (existingIndex !== -1 && newCart[existingIndex].quantity > 1) {
      newCart[existingIndex] = {
        ...newCart[existingIndex],
        quantity: newCart[existingIndex].quantity - 1,
      };
      console.log("clicked")
    }

    return newCart;
  });
}
    function handleRemoveFromCart (product) {
    setCart(prevCart => prevCart.filter(item => item.product.id !== product.id));
  };

  const cartCount = cart.reduce(
  (total, item) => total + item.quantity,
  0
);

  return(
    <>
    <Header cartCount={cartCount}/>
   <Outlet context={{cart,addToCart,handleRemoveFromCart,increaseQuantity,decreaseQuantity,cartCount}}/>
   <Footer/>
    </>
  )
}

export default App
