import { useEffect,useState } from "react"
import { useOutletContext } from "react-router";
import ProductCard from "../components/productCard";
import "./shop.css"

function Shop (){
    const { addToCart } = useOutletContext();

    const [products, setProducts] = useState([]);
    const [loading,setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    }

    fetchProducts();
  }, []);

  if(loading) return <p>Loading...</p>

    return(
     <>
    <div className='product-grid'>
            {products.map(product => (
                <ProductCard key={product.id} product={product} addToCart={addToCart}/>
            ))}
            </div>
     </>
    )
}

export default Shop