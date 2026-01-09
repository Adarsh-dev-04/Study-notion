import { useState } from "react";
import { AiOutlineEyeInvisible, AiOutlineEye } from "react-icons/ai";
import { useNavigate } from "react-router";
import { toast } from "react-hot-toast";

const LoginForm = ({ setisLoggedIn }) => {
  const [FormData, setFormData] = useState({ email: "", password: "" });

  const [showPassword, setShowPassword] = useState(false);
  const navigate=useNavigate();

  function changeHandler(event) {
    setFormData((prevData) => ({
      ...prevData,
      [event.target.name]: event.target.value,
    }));
  }
  function submitHandler(event) {
    event.preventDefault();
    setisLoggedIn(true);
    toast.success("Logged In");
    navigate('/dashboard');
  }
  return (
    <form onSubmit={submitHandler}>
      <label htmlFor="email">
        <p>
          Email Address<sup>*</sup>
        </p>
        <input
          type="email"
          required
          value={FormData.email}
          onChange={changeHandler}
          placeholder="Enter email id"
          name="email"
          id="email"
        />
      </label>
      <label htmlFor="password">
        <p>
          Password<sup>*</sup>
        </p>
        <input
          type={showPassword ? "text" : "password"}
          required
          value={FormData.password}
          onChange={changeHandler}
          placeholder="Enter password"
          name="password"
          id="password"
        />

        <span
          onClick={() => {
            setShowPassword((prev) => !prev);
          }}
        >
          {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
        </span>

        
          <p>Forget Password</p>
      </label>

      <button type="submit">Sign In</button>
    </form>
  );
};

export default LoginForm;
