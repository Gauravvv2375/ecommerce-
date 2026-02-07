import { Link } from "react-router-dom"
const Navbar = () =>{
    return(
        <ul>
            
            <li><Link to="login">Login</Link></li>
            <li><Link to="logout">Logout</Link></li>
            <li><Link to="product">Products</Link></li>
            <li><Link to="cart">Cart</Link></li>
           

            
        </ul>
    )
}
export default Navbar