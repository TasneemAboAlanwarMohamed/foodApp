
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthHeader from "../../../Shared/components/AuthHeader/AuthHeader";
import { AuthAPI } from "../../../../api";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

export default function ForgetPassword() {
  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await AuthAPI.ForgotPassword(data);
      toast.success(response.data.message);
        navigate("/reset-pass");
    } catch (error) {
      toast.error(
        error.response.data.message ||
          "Failed to send reset link. Please try again.",
      );
    }
  };

  return (
    <>
      <AuthHeader title={'Forgot Password'} subtitle={'No worries! Please enter your email and we will send a password reset link'}/>

        <form className="mt-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="custom-input">
            <span className="icon ">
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
              className="form-control py-2 text-muted mb-5"
              placeholder="Enter your email"
              aria-describedby="emailHelpBlock"
            />
          </div>
          {errors.email && (
            <span className="text-danger"> {errors.email.message} </span>
          )}

          <button className="btn custom-btn my-4 w-100 fw-bold fs-5 ">
            Submit
          </button>
        </form>
      
    </>
  );
}
