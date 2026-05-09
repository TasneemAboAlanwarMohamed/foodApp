import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/header.png";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import NoData from "../../../Shared/components/NoData/NoData";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import { toast } from "react-toastify";
import { deleteRecipe, getRecipes } from "../../../../api/modules/recipes";

export default function UsersList() {

  const [recipeName, setRecipeName] = useState("");
   const [userId, setUserId] = useState(0);

  // delete modal
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = (recipe) => {
    setUserId(recipe.id);
    setRecipeName(recipe.name);
    setShow(true);
  };

  // get users list
  const [usersList, setUsersList] = useState([]);

  const getUserList = async () => {
    try {
      const response = await getRecipes();
      setUsersList(response.data.data);
    } catch (error) {
      console.log(error);
      toast.error(`Failed to fetch users List. Please try again.`);
    }
  };

   // delete user recipe
    const DeleteUsersList = async () => {
      try {
        const respose = await deleteRecipe(userId);
        setUsersList(usersList.filter((user) => user.id != userId));
        handleClose();
        toast.success(`${recipeName} deleted successfully 🎉`);
      } catch (error) {
        toast.error(`Failed to delete ${recipeName}. Please try again.`);
      }
    };
  

  useEffect(() => {
    getUserList();
  }, []);

  return (
    <>
      <Header
        title={"Users List"}
        description={
          "You can now add your items that any user can order it from the Application and you can edit"
        }
        imgUrl={headerImg}
      />

      {/* delete modal */}
      <Modal className="p-5" show={show} onHide={handleClose}>
        <Modal.Header closeButton className="text-danger"></Modal.Header>
        <Modal.Body className="text-center px-5 py-4 ">
          <DeleteConfirmation deleteItem={"Recipe"} itemName={recipeName} />
        </Modal.Body>
        <Modal.Footer className="py-4">
          <Button variant="outline-danger" onClick={DeleteUsersList}>
            Delete this item
          </Button>
        </Modal.Footer>
      </Modal>

      <div className=" py-4 d-flex align-items-center justify-content-between  ">
        <div>
          <h4 className="mb-0">Users Table Details</h4>
          <span className="text-muted">You can check all details</span>
        </div>
      </div>

      {usersList.length > 0 ? (
        <table className="table table-striped table-hover align-middle">
          <thead>
            <tr>
              <th scope="col">Item Name</th>
              <th scope="col">Image</th>
              <th scope="col">Price</th>
              <th scope="col">Description</th>
              <th scope="col">Creation Date</th>
              <th scope="col">Category</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {usersList.map((user) => (
              <tr key={user.id}>
                <th scope="row">{user.name}</th>
                <td>
                  {user.imagePath ? (
                    <img
                      className="table-img"
                      src={`https://upskilling-egypt.com:3006/${user.imagePath}`}
                      alt={`${user.name} image`}
                    />
                  ) : (
                    <span>No Image</span>
                  )}
                </td>
                <td>{user.price}</td>
                <td>{user.description}</td>
                <td>{user.creationDate}</td>
                <td>{user.category[0].name}</td>
                <td className="pointer">
                  <FontAwesomeIcon
                    icon={faPenToSquare}
                    className="text-warning"
                  />

                  <FontAwesomeIcon
                    onClick={() => handleShow(user)}
                    icon={faTrash}
                    className="text-danger ms-2"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <NoData />
      )}
    </>
  );
}
