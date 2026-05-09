import AuthHeader from '../../../Shared/components/AuthHeader/AuthHeader'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { AuthAPI } from '../../../../api';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { toast } from 'react-toastify';

export default function VerifyAccount() {
const navigate = useNavigate();

  const {
      register,
      formState: { errors },
      handleSubmit,
    } = useForm();

    const onSubmit = async (data) => {
      console.log(data);
      
        try {
          const response = await AuthAPI.verifyUserAccount(data);
          toast.success(response.data.message);
          navigate('/login');
      
        } catch (error) {  
          toast.error(error.response?.data?.message || "Verification failed. Please try again.");
        }
      }; 

  return <>

  <AuthHeader title={'Verify Account'} subtitle={'Please Enter Your Otp  or Check Your Inbox'}/>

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
              className="form-control py-2 text-muted"
              placeholder="Email"
              aria-describedby="emailHelpBlock"
            />
          </div>
          {errors.email && (
            <span className="text-danger"> {errors.email.message} </span>
          )}

              <div className="custom-input mt-3 mb-5 ">
            <span className="icon ">
              <FontAwesomeIcon icon={faLock} />
            </span>
            <div className="divider"></div>

            <input
              {...register("code", {
                required: "OTP is required",
              })}
              type="text"
              className="form-control py-2 text-muted"
              placeholder="OTP"
              aria-describedby="OTPHelpBlock"
            />
          </div>
          {errors.code && (
            <span className="text-danger"> {errors.code.message} </span>
          )}

<button className='btn custom-btn fs-5 w-100 fw-semibold mb-5'>Send</button>

  </form>
  
  </>
}
