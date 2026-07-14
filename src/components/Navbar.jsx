import { Link } from "react-router"


function Navbar() {
  return (
    <nav>
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/add">AddTask</Link> 
    </nav>
    
  )
}

export default Navbar

