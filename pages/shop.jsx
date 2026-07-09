import { useEffect,useState } from "react"
import ProductCard from "../components/productCard";
import Header from "../components/header"
import Footer from "../components/footer"
import "./shop.css"

function Shop (){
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
     <Header/>
    <div className='product-grid'>
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
     <Footer/>
     </>
    )
}

export default Shop