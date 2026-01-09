import { useState } from "react";
import { AiOutlineEyeInvisible, AiOutlineEye } from "react-icons/ai";
import { Link, useNavigate } from "react-router";
import { toast } from "react-hot-toast";

const SignupForm = ({ setisLoggedIn }) => {
  const [FormData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [accountType,setAccountType]=useState('');
  const navigate = useNavigate();

  function changeHandler(event) {
    setFormData((prevData) => ({
      ...prevData,
      [event.target.name]: event.target.value,
    }));
  }
  function submitHandler(event) {
    event.preventDefault();
    let createPass = document.getElementById("CreatePassword");
    let confirmPass = document.getElementById("ConfirmPassword");
    if (createPass.value === confirmPass.value) {
      setisLoggedIn(true);
      toast.success("Signed In");
      navigate("/dashboard");
      createPass.value=FormData.password;
      confirmPass.value=FormData.password;
      const accData={...FormData,accountType}
      console.log(accData);
    }
    else{
      toast.error('Passwords do not matched')
    }
  }

  return (
    <>
      <div className="flex m-2 rounded-full bg-blue-300 w-fit">
        <button className={`px-4 py-1 w-50% rounded-full ${accountType==='student'?'bg-blue-500 text-white':'text-gray-500 bg-transparent transition-all duration-200'}`} onClick={()=>{setAccountType('student')}}>student</button>
        <button className={`px-4 py-1 rounded-full ${accountType==='instructor'?'bg-blue-500 text-white':'text-gray-500 bg-transparent transition-all duration-200'}`} onClick={()=>{setAccountType('instructor')}}>Instructor</button>
      </div>
      <form onSubmit={submitHandler}>
        <div>
          <label htmlFor="fName">
            <p>
              First Name
              <sup>*</sup>
            </p>
            <input
              type="text"
              name="firstName"
              required
              value={FormData.firstName}
              onChange={changeHandler}
              placeholder="Enter your First Name"
              id="fName"
            />
          </label>

          <label htmlFor="lName">
            <p>
              Last Name
              <sup>*</sup>
            </p>
            <input
              type="text"
              name="lastName"
              required
              value={FormData.lastName}
              onChange={changeHandler}
              placeholder="Enter your Last Name"
              id="lName"
            />
          </label>
        </div>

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
        <div>
          <label htmlFor="CreatePassword">
            <p>
              Create Password<sup>*</sup>
            </p>
            <input
              type={showCreatePassword ? "text" : "password"}
              required
              onChange={changeHandler}
              placeholder="Create password"
              name="password"
              id="CreatePassword"
            />

            <span
              onClick={() => {
                setShowCreatePassword((prev) => !prev);
              }}
            >
              {showCreatePassword ? (
                <AiOutlineEyeInvisible />
              ) : (
                <AiOutlineEye />
              )}
            </span>
          </label>

          <label htmlFor="ConfirmPassword">
            <p>
              Confirm Password<sup>*</sup>
            </p>
            <input
              type={showConfirmPassword ? "text" : "password"}
              required
              onChange={changeHandler}
              placeholder="Confirm password"
              name="password"
              id="ConfirmPassword"
            />

            <span
              onClick={() => {
                setShowConfirmPassword((prev) => !prev);
              }}
            >
              {showConfirmPassword ? (
                <AiOutlineEyeInvisible />
              ) : (
                <AiOutlineEye />
              )}
            </span>
          </label>
        </div>

        <button type="submit">Sign Up</button>
      </form>
    </>
  );
};

export default SignupForm;
