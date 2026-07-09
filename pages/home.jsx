import Header from "../components/header"
import Footer from "../components/footer"
import "./home.css"


function Home (){
    return(
        <>
       <Header/>

             <main>
                <section className="hero">
                    <div>
                        <h2>Welcome to FakeMart</h2>

                        <p>
                            Where the products are fake, the prices are fake,
                            and your cart is fake too.
                        </p>

                        <button>Start Shopping</button>
                    </div>
                </section>
            </main>

       <Footer/>
        </>
    )
}

export default Home