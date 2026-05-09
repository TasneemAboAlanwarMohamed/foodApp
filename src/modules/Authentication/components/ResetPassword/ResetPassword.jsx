import { faEnvelope, faEye } from "@fortawesome/free-regular-svg-icons";
import { faEyeSlash, faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthHeader from "../../../Shared/components/AuthHeader/AuthHeader";
import { AuthAPI } from "../../../../api";
import { useState } from "react";

export default function ResetPassword() {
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

  const onSubmit = async (data) => {
    try {
      const response = await AuthAPI.ResetPassword(data);

      toast.success(
        "Password reset successful! Please log in with your new password.",
      );
      navigate("/login");
    } catch (error) {
      toast.error(
        error.response.data.message ||
          "Password reset failed. Please try again.",
      );
    }
  };

  return (
    <>
      <AuthHeader
        title={"Reset Password"}
        subtitle={"Please Enter Your Otp  or Check Your Inbox"}
      />

      <form className="mt-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="custom-input">
          <span className="icon fs-5 ">
            <FontAwesomeIcon icon={faEnvelope} />
          </span>
          <div className="divider"></div>

          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Email is invalid",
              },
            })}
            type="email"
            className="form-control py-2 text-muted "
            placeholder="Email"
            aria-describedby="emailHelpBlock"
          />
        </div>
        {errors.email && (
          <span className="text-danger"> {errors.email.message} </span>
        )}

        <div className="custom-input mt-3">
          <span className="icon ">
            <FontAwesomeIcon icon={faLock} />
          </span>
          <div className="divider"></div>

          <input
            {...register("seed", {
              required: "OTP is required",
            })}
            type="text"
            className="form-control py-2 text-muted "
            placeholder="OTP"
            aria-describedby="OTPHelpBlock"
          />
        </div>
        {errors.seed && (
          <span className="text-danger"> {errors.seed.message} </span>
        )}

        <div className="custom-input my-3">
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
            placeholder="New Password"
            aria-describedby="passwordHelpBlock"
          />
        </div>
        {errors.password && (
          <span className="text-danger"> {errors.password.message} </span>
        )}

        <div className="custom-input ">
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
            placeholder="Confirm New Password"
            aria-describedby="passwordHelpBlock"
          />
        </div>
        {errors.confirmPassword && (
          <span className="text-danger">
            {" "}
            {errors.confirmPassword.message}{" "}
          </span>
        )}

        <button className="btn custom-btn my-4 w-100 fw-semibold fs-5 ">
          Reset Password
        </button>
      </form>
    </>
  );
}
