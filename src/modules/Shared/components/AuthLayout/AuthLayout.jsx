import { Outlet } from "react-router-dom";
import authLogo from "../../../../assets/images/logo.png";
export default function AuthLayout() {
  return (
    <>
      <div className="auth-container ">
        <div className="container-fluid bg-overlay">
          <div className="row justify-content-center align-items-center vh-100 ">
            <div className=" col-lg-6 col-md-6 bg-white px-5 py-6 rounded rounded-2 shadow">
              <div className="logo text-center mt-4 mb-2">
                <img className="w-50" src={authLogo} alt="logo-image" />
              </div>

              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
