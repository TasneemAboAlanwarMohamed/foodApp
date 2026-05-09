import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faEyeSlash,
  faLock
} from "@fortawesome/free-solid-svg-icons";
import { useForm } from "react-hook-form";
import { AuthAPI } from "../../../../api";
import { toast } from "react-toastify";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import authLogo from "../../../../assets/images/logo.png";
import AuthHeader from '../../../Shared/components/AuthHeader/AuthHeader';
import { useNavigate } from "react-router-dom";

export default function ChangePassword({show, handleClose}) {
 const navigate = useNavigate();
const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    watch,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const password = watch("newPassword");

   const onSubmit = async (data) => {
    try {
      const response = await AuthAPI.ChangeUserPassword(data);
      handleClose();
      toast.success('Password changed successfully!')
      navigate("/login");
      
    } catch (error) {
      toast.error('Failed to change password.');
    }
  };

  return<>
   
   <div className=" col-md-6 bg-white px-5 py-6 rounded rounded-2 shadow">
           <Modal  show={show} onHide={handleClose} centered>
             <Modal.Body className="px-5 ">
               <div className="logo text-center mt-4 mb-2">
                 <img className="w-75" src={authLogo} alt="logo-image" />
               </div>
   
               <AuthHeader
                 title={"Change Your Password"}
                 subtitle={"Enter your details below"}
               />
   
               <form className="mt-4">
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
                     {...register("oldPassword", {
                       required: "Old Password is required",
                       pattern: {
                         value: /^[a-zA-Z0-9!@#\$%\^\&*_=+-]{8,12}$/,
                         message:
                           "Wrong Password!",
                       },
                     })}
                     type={showPassword ? "text" : "password"}
                     className="form-control py-2 text-muted"
                     placeholder="Old Password"
                     aria-describedby="passwordHelpBlock"
                   />
                 </div>
                 {errors.oldPassword && (
                         <span className="text-danger"> {errors.oldPassword.message} </span>
                       )}
   
                 <div className="custom-input my-3">
                   <span className="icon ">
                     <FontAwesomeIcon icon={faLock} />
                   </span>
                   {showNewPassword ? (
                     <span
                       className="eye-icon"
                       onClick={() => setShowNewPassword(!showNewPassword)}
                     >
                       {" "}
                       <FontAwesomeIcon icon={faEye} />{" "}
                     </span>
                   ) : (
                     <span
                       className="eye-icon"
                       onClick={() => setShowNewPassword(!showNewPassword)}
                     >
                       <FontAwesomeIcon icon={faEyeSlash} />{" "}
                     </span>
                   )}
                   <div className="divider"></div>
   
                   <input
                     {...register("newPassword", {
                       required: "New Password is required",
                       pattern: {
                         value: /^[a-zA-Z0-9!@#\$%\^\&*_=+-]{8,12}$/,
                         message:
                           "Password must be at least 8 characters and at most 12 characters",
                       },
                     })}
                     type={showNewPassword ? "text" : "password"}
                     className="form-control py-2 text-muted"
                     placeholder="New Password"
                     aria-describedby="passwordHelpBlock"
                   />
                 </div>
                 {errors.newPassword && (
                         <span className="text-danger"> {errors.newPassword.message} </span>
                       )} 
   
                 <div className="custom-input my-3">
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
                     {...register("confirmNewPassword", {
                       required: "Confirm New Password is required",
                        validate: (value) =>
                          value === password || "Passwords do not match"
                     })}
                     type={showConfirmPassword ? "text" : "password"}
                     className="form-control py-2 text-muted"
                     placeholder="Confirm New Password"
                     aria-describedby="passwordHelpBlock"
                   />
                 </div>
                 {errors.confirmNewPassword && (
                   <span className="text-danger"> {errors.confirmNewPassword.message} </span>
                 )}
   
                 <button className="btn custom-btn my-4 w-100 fw-semibold fs-5 ">
                   Change Password
                 </button>
               </form>
             </Modal.Body>
           </Modal>
         </div>
   
     
    
  
</>
}


  
  

