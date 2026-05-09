import { faAngleDown, faBell } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import avatar from '../../../../assets/images/avatar.png';
import SearchInput from "../SearchInput/SearchInput";
import { AuthContext } from "../../../../context/AuthContext";
import { useContext } from "react";


export default function Navbar() {
  const {loginData} = useContext(AuthContext);

return <>
 
    <nav className="navbar navbar-expand-lg navbar-light bg-light rounded rounded-4">
  <div className="container-fluid">
    <a className="navbar-brand" href="#"></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse align-items-center " id="navbarSupportedContent">
      
        <div className="col-md-6 pt-3">
          <SearchInput/>
        </div>
    
      <ul className="navbar-nav ms-auto d-flex align-items-center ">
        <li className=" ">
          
            <img src={avatar} className="me-2" alt="avatar-image" />
            {loginData?.userName}
        </li>

         <li className=" px-5">
          <FontAwesomeIcon icon={faAngleDown} />
        </li>

         <li className="nav-item position-relative">
          <FontAwesomeIcon className="bell" icon={faBell} />
        </li>
        
        
      </ul>
     
    </div>
  </div>
</nav>
  
</>

}



    

  

     