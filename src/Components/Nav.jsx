import Logo from "./Logo" 
import { Link } from "react-router"

function Nav(){
    return(
    <header className="w-full max-w-[1440px] px-6">
        <nav className="flex items-center justify-between py-6">
          <Logo/>
          <div>
            <Link className="bg-blue-700 p-1 text-white rounded-lg font-medium " to="/auth/login">Login</Link>
          </div>
        </nav>
    </header>
    )
}
export default Nav