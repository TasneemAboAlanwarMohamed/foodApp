import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import logo from "../../../../assets/images/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <>
      <div className="not-found  vh-100">
        <div className="container-fluid ">
        <div className="p-5">
            <div className="">
            <img src={logo} alt="Logo" />
          </div>

        <div className="pt-5 ps-5">
            <h2 className="h1">Oops</h2>
          <h3 className="text-success fw-bold h2">Page not found </h3>
          <p className="py-2 fs-5">
            This Page doesn’t exist or was removed! <br/> We suggest you back to home.
          </p>
        </div>

        <div>
          <button 
          onClick={() => navigate(-1)}
          className="btn btn-success px-5 py-2 fw-bold mt-5 ms-5">
            <FontAwesomeIcon className="me-2" icon={faArrowLeft} />
            Back To Home</button>
        </div>
        </div>
        </div>
      </div>
    </>
  );
}
