import Footer from "../Components/Footer"
import Nav from "../Components/Nav"
import Main from "../Components/Main"
export default function Home() {
    return(
 <div className="min-h-screen flex flex-col items-center">
      <Nav/>

      <Main/>

      <Footer/>
    </div>
    )
}