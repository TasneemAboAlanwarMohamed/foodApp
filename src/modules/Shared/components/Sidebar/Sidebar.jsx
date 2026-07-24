import { useNavigate } from "react-router-dom";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faHouse } from "@fortawesome/free-regular-svg-icons";
import {
  faHeart,
  faKitchenSet,
  faLock,
  faLockOpen,
  faRightFromBracket,
  faUserGroup,
  faUtensils
} from "@fortawesome/free-solid-svg-icons";
import logo from "../../../../assets/images/3.png";
import { useContext, useState } from "react";
import ChangePassword from "../../../Authentication/components/ChangePassword/ChangePassword";
import { AuthContext } from "../../../../context/AuthContext";
import { Button, Modal } from "react-bootstrap";
import DeleteConfirmation from "../DeleteConfirmation/DeleteConfirmation";

export default function SidebarComponent() {
  const { loginData, setLoginData } = useContext(AuthContext);

  const [show, setShow] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const toggleCollapsed = () => {
    setIsCollapsed(!isCollapsed);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setLoginData(null);
    navigate("/login");
  };

  const isAdmin = loginData?.userGroup != "SystemUser";

  return (
    <>

    {/* logout modal */}
     
      <Modal  show={showLogoutModal} onHide={() => setShowLogoutModal(false)} centered>
        <Modal.Header closeButton>
        </Modal.Header>
        <Modal.Body className="p-5">
          
          <h4>Are you sure you want to logout ?</h4>

          <div className="d-flex justify-content-center align-items-center mt-5">
          <Button variant="secondary" className="me-3 py-2 px-4" onClick={() => {
            setShowLogoutModal(false);
          }}>
            Cancel
          </Button>

           <Button variant="danger" className="py-2 px-4" onClick={() => {
            logout();
            setShowLogoutModal(false);
          }}>
            Logout
          </Button>
         </div>
        </Modal.Body>
          
      </Modal>

      {/* change password */}
      <ChangePassword show={show} handleClose={handleClose} />

      <div className="sidebar-container">

        <Sidebar collapsed={isCollapsed} className="h-100">
          <div className=" my-5">
            <img
              className={`img-fluid pointer`}
              src={logo}
              alt="sidebar-Logo"
              onClick={() => toggleCollapsed()}
            />
          </div>
          <Menu>
            <MenuItem
              component={<Link to="/dashboard" />}
              icon={<FontAwesomeIcon icon={faHouse} />}
            >
              {" "}
              Home{" "}
            </MenuItem>

            {isAdmin ? (
              <MenuItem
                component={<Link to="/dashboard/users" />}
                icon={<FontAwesomeIcon icon={faUserGroup} />}
              >
                {" "}
                Users{" "}
              </MenuItem>
            ) : (
              <></>
            )}

            <MenuItem
              component={<Link to="/dashboard/recipes" />}
              icon={<FontAwesomeIcon icon={faUtensils} />}
            >
              {" "}
              Recipes{" "}
            </MenuItem>
            {isAdmin? (
              <MenuItem
                component={<Link to="/dashboard/categories" />}
                icon={<FontAwesomeIcon icon={faCalendarDays} />}
              >
                {" "}
                Categories{" "}
              </MenuItem>
            ) : (
              <></>
            )}

            {loginData?.userGroup == 'SystemUser'? (
              <MenuItem
                component={<Link to="/dashboard/favourites" />}
                icon={<FontAwesomeIcon icon={faHeart} />}
              >
                {" "}
                Favourites{" "}
              </MenuItem>
            ) : (
              <></>
            )}

            <MenuItem
              onClick={handleShow}
              icon={<FontAwesomeIcon icon={faLockOpen} />}
            >
              {" "}
              Change Password{" "}
            </MenuItem>
            <MenuItem
              onClick={() => {setShowLogoutModal(true)}}
              icon={<FontAwesomeIcon icon={faRightFromBracket} />}
            >
              {" "}
              Logout{" "}
            </MenuItem>
          </Menu>
        </Sidebar>
      </div>
    </>
  );
}
