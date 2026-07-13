import { Link } from "react-router"
import "./home.css"


function Home (){
    return(
        <>


             <main>
                <section className="hero">
                    <div>
                        <h2>Welcome to FakeMart</h2>

                        <p>
                            Where the products are fake, the prices are fake,
                            and your cart is fake too.
                        </p>

                         <Link to= "/shop" className="linkBtn"> Start Shopping</Link>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Home