import {
  faEye,
  faEyeSlash,
  faGlobe,
  faLock,
  faMobileScreen,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AuthAPI } from "../../../../api";
import { toast } from "react-toastify";
import AuthHeader from "../../../Shared/components/AuthHeader/AuthHeader";
import { faEnvelope, faUser } from "@fortawesome/free-regular-svg-icons";

export default function Register() {

const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    watch,
    formState: { errors },
    handleSubmit,
  } = useForm();

const password = watch("password");

 const appendToFormData = (data) => {
  const formData = new FormData();

  formData.append('userName', data.userName);
  formData.append('country', data.country);
  formData.append('password', data.password);
  formData.append('email', data.email);
  formData.append('phoneNumber', data.phoneNumber);
  formData.append('confirmPassword', data.confirmPassword);

  return formData;
 }

  const onSubmit = async (data) => {
    const formData = appendToFormData(data);
    try {
      const response = await AuthAPI.Register(formData);
      console.log(response);
      toast.success(response.data.message);
      navigate('/verify-account');
      
    } catch (error) {
      console.log(error);
      console.log(error.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <>
      <AuthHeader title={'Register'} subtitle={'Welcome Back! Please enter your details'}/>

      <form className="my-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          <div className="col-md-6">

            
            <div className="custom-input">
              <span className="icon ">
                <FontAwesomeIcon icon={faUser} />
              </span>
              <div className="divider"></div>
              <input
                {...register("userName", { required: "userName is required" })}
                type="text"
                className="form-control py-2 text-muted"
                placeholder="UserName"
                aria-describedby="userNameHelpBlock"
              />
            </div>
            {errors.userName && (
              <span className="text-danger">{errors.userName.message}</span>
            )}

            <div className="custom-input mt-4">
              <span className="icon ">
                <FontAwesomeIcon icon={faGlobe} />
              </span>

              <div className="divider"></div>

              <input
                {...register("country", { required: "country is required" })}
                type="text"
                className="form-control py-2 text-muted"
                placeholder="Country"
                aria-describedby="CountryHelpBlock"
              />
            </div>
            {errors.country && (
              <span className="text-danger">{errors.country.message}</span>
            )}

            <div className="custom-input mt-4">
              <span className="icon ">
                <FontAwesomeIcon icon={faLock} />
              </span>
              {showPassword ? (
                <span
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {" "}
                  <FontAwesomeIcon icon={faEye} />{" "}
                </span>
              ) : (
                <span
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <FontAwesomeIcon icon={faEyeSlash} />{" "}
                </span>
              )}

              <div className="divider"></div>
              <input
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value: /^[a-zA-Z0-9!@#\$%\^\&*_=+-]{8,12}$/,
                    message:
                      "Password must be at least 8 characters and at most 12 characters",
                  },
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
          </div>

          <div className="col-md-6">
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
                <FontAwesomeIcon icon={faMobileScreen} />
              </span>

              <div className="divider"></div>

              <input
                {...register("phoneNumber", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
                    message: "Please enter a valid phone number",
                  },
                })}
                type="text"
                className="form-control py-2 text-muted"
                placeholder="PhoneNumber"
                aria-describedby="phoneNumberHelpBlock"
              />
            </div>
            {errors.phoneNumber && (
              <span className="text-danger">{errors.phoneNumber.message}</span>
            )}

            <div className="custom-input mt-4">
              <span className="icon ">
                <FontAwesomeIcon icon={faLock} />
              </span>
              {showConfirmPassword ? (
                <span
                  className="eye-icon"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {" "}
                  <FontAwesomeIcon icon={faEye} />{" "}
                </span>
              ) : (
                <span
                  className="eye-icon"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <FontAwesomeIcon icon={faEyeSlash} />{" "}
                </span>
              )}

              <div className="divider"></div>

              <input
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  validate: (value) => 
                    value === password || "Passwords do not match"
                  })}
                type={showConfirmPassword ? "text" : "password"}
                className="form-control py-2 text-muted"
                placeholder="confirm-Password"
                aria-describedby="confirmPasswordHelpBlock"
              />
            </div>
            {errors.confirmPassword && (
              <span className="text-danger">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>
        </div>
        <div className="mt-2 text-end">
          <Link to={"/login"} className="text-decoration-none main-color">
            Login Now?
          </Link>
        </div>

        <div className="col-md-8 mx-auto">
          <button className="btn custom-btn my-4 w-100 fw-semibold fs-5 ">
            Register
          </button>
        </div>
      </form>
    </>
  );
}
