import { Link } from "react-router";
import logo from "../assets/Logo.svg";
import "../App.css";
import toast from "react-hot-toast";

function Navbar({ isLoggedIn, setisLoggedIn }) {

  const buttonStyle="px-2 py-1 bg-gray-900 rounded-sm border-2 border-gray-500 hover:bg-gray-700 hover:text-gray-300 cursor-pointer";

  return (
    <div className="flex justify-around text-gray-400 mt-2 mb-2">
      <Link to="/">
        <img src={logo} alt="logo" width={160} height={32} loading="lazy" />
      </Link>

      <nav>
        <ul className="flex gap-3">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/">About</Link>
          </li>
          <li>
            <Link to="/">Contact</Link>
          </li>
        </ul>
      </nav>
      <div className="flex gap-3">
        {
          !isLoggedIn &&
          <Link to="/login">
            <button className={`${buttonStyle}`} >Login</button>
          </Link>
        }
        {
          !isLoggedIn &&
          <Link to="/signup">
            <button className={`${buttonStyle}`}>Signup</button>
          </Link>
        }
        {
          isLoggedIn &&
          <Link to="/">
            <button className={`${buttonStyle}`} onClick={()=>{
              setisLoggedIn(false); 
              toast.success('Logged Out');
            }}>Logout</button>
          </Link>
        }
        {
          isLoggedIn &&
          <Link to='/dashboard'>
            <button className={`${buttonStyle}`}>Dashboard</button>
          </Link>
        }
      </div>
    </div>
  );
}
export default Navbar;
