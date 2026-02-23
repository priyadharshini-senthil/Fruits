import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/apple"> Apple</Link> | 
      <Link to="/banana"> Banana</Link>
    </nav>
  );
}

export default Navbar;