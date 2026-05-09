import { useContext } from "react";
import { AuthContext } from "../../../../context/AuthContext";


export default function Banner({title, buttonText, onAdd}) {
  const {loginData} = useContext(AuthContext);
  return<>
  
   <div className=" py-4 d-flex align-items-center justify-content-between  ">
        <div>
          <h4 className="mb-0">{title} Table Details</h4>
          <span className="text-muted ">You can check all details</span>
        </div>

         {loginData?.userGroup != 'SystemUser' ? <button className="btn btn-success px-5 py-2 fw-bold" onClick={onAdd}>
          {buttonText}
        </button> : <></>}
        
      </div>
  </>
}
