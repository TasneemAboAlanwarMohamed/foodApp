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
import { DeleteUser, GetUsers } from "../../../../api/modules/users";
import CustomPagination from "../../../Shared/components/Pagination/Pagination";

export default function UsersList() {
  const [usersList, setUsersList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 10;

  // delete modal
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleClose = () => setShowModal(false);

  const handleDeleteClick = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  // get users list
  const getUsersList = async () => {
    try {
      const response = await GetUsers({
      pageNumber: currentPage,
      pageSize,
    });
    console.log(response.data);
      setUsersList(response.data.data);
      setTotalPages(response.data.totalNumberOfPages)
    } catch (error) {
      
      toast.error(`Failed to fetch users List. Please try again.`);
    }
  };

  // delete user
  const deleteUser = async () => {
    try {
      const respose = await DeleteUser(selectedItem.id);
      setUsersList(usersList.filter((user) => user.id != selectedItem.id));
      handleClose();
      toast.success(`${selectedItem.userName} deleted successfully 🎉`);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    getUsersList();
  }, [currentPage]);

  

  return (
    <>
      <Header
        title={"Users List"}
        description={
          "You can now add your items that any user can order it from the Application and you can edit"
        }
        imgUrl={headerImg}
      />

        <DeleteConfirmation
                show={showModal}
                onClose={handleClose}
                onConfirm={deleteUser}
                deleteItem={"User"}
                itemName={selectedItem?.userName}
            />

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
              <th scope="col">ID</th>
              <th scope="col">Image</th>
              <th scope="col">User Name</th>
              <th scope="col">Email</th>
              <th scope="col">Creation Date</th>
              <th scope="col">Phone Number</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {usersList.map((user) => (
              <tr key={user.id}>
                <th scope="row">{user.id}</th>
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
                <td>{user.userName}</td>
                <td>{user.email}</td>
                <td>{new Date(user?.creationDate).toLocaleDateString('en-GB')}</td>
                <td>{user.phoneNumber}</td>
                <td className="pointer">
                  <FontAwesomeIcon
                    icon={faPenToSquare}
                    className="text-warning"
                  />

                  <FontAwesomeIcon
                    onClick={() => handleDeleteClick(user)}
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

      <CustomPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
    </>
  );
}
