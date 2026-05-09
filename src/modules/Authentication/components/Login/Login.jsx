
import { faLock, faMobileScreen, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useContext, useState } from "react";
import { AuthAPI } from "../../../../api";
import AuthHeader from "../../../Shared/components/AuthHeader/AuthHeader";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { AuthContext } from "../../../../context/AuthContext";

export default function Login() {

  const {saveLoginData} = useContext(AuthContext);

   const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await AuthAPI.login(data);
      localStorage.setItem("token", response.data.token);
      saveLoginData();
      toast.success("Login successful! Redirecting to Dashboard");

      navigate("/dashboard");
     
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    }
  };
  return (
    <>
    <AuthHeader title={'Log In'} subtitle={'Welcome Back! Please enter your details'}/>

      <form onSubmit={handleSubmit(onSubmit)} className="my-4">
        <div className="custom-input">
          <span className="icon ">
            <FontAwesomeIcon icon={faEnvelope} />
          </span>
          <div className="divider"></div>

          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Email is Invalid",
              },
            })}
            type="email"
            className="form-control py-2 text-muted"
            placeholder="Enter your E-mail"
            aria-describedby="emailHelpBlock"
          />
        </div>
        {errors.email && (
          <span className="text-danger">{errors.email.message}</span>
        )}

        <div className="custom-input mt-4">
          <span className="icon ">
            <FontAwesomeIcon icon={faLock} />
          </span>
         {showPassword ? (
           <span className="eye-icon" onClick={ () => {setShowPassword(!showPassword)}}>
            <FontAwesomeIcon icon={faEye} />
          </span>
         ) : ( <span className="eye-icon" onClick={ () => {setShowPassword(!showPassword)}}>
            <FontAwesomeIcon icon={faEyeSlash} />
          </span>)}
          <div className="divider"></div>

          <input
            {...register("password", {
              required: "Password is required",
              pattern: {
                value: /^[a-zA-Z0-9!@#\$%\^\&*_=+-]{8,12}$/,
                message: 'Password must be at least 8 characters and at most 12 characters'
              }
            })}
            type={showPassword ? "text" : "password"}
            className="form-control py-2 text-muted"
            placeholder="Password"
            aria-describedby="passwordHelpBlock"
          />
        </div>
        {errors.password && (
          <span className="text-danger">{errors.password.message}</span>
        )}

        <div className="links d-flex justify-content-between mt-1">
          <Link to={"/register"} className="text-decoration-none text-black">
            Register Now?
          </Link>

          <Link to={"/forget-pass"} className="text-decoration-none main-color">
            Forgot Password?
          </Link>
        </div>

        <button className="btn custom-btn my-4 w-100 fw-semibold fs-5 ">
          Login
        </button>
      </form>
    </>
  );
}
