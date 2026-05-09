import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/header.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import {
  createCategory,
  deleteCategoryById,
  getCategory,
} from "../../../../api/modules/categories";
import { toast } from "react-toastify";
import NoData from "../../../Shared/components/NoData/NoData";
import Banner from "../../../Shared/components/Banner/Banner";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { useForm } from "react-hook-form";
import { Pagination } from "react-bootstrap";
import Action from "../../../Shared/components/Action/Action";

export default function CategoriesList() {
  const [categoryId, setCategoryId] = useState(0);
  const [categoryName, setCategoryName] = useState("");

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // delete modal
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = (category) => {
    setCategoryId(category.id);
    setCategoryName(category.name);
    setShow(true);
  };

  // Add modal
  const [showAdd, setShowAdd] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const handleShowAdd = () => setShowAdd(true);

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await createCategory(data);
      handleCloseAdd();
      getCategoriesList();
      toast.success(`${response.data.name} added successfully 🎉`);
    } catch (error) {
      toast.error(`Failed to add category. Please try again.`);
    }
  };

  // get categories list
  const [categoriesList, setCategoriesList] = useState([]);

  const getCategoriesList = async (page) => {
    try {
      const response = await getCategory(page);
      setCategoriesList(response.data.data);
      setTotalPages(response.data.totalNumberOfPages);
    } catch (error) {
      toast.error(`Failed to fetch categories list. Please try again.`);
    }
  };

  // delete category
  const deleteCategory = async () => {
    try {
      const response = await deleteCategoryById(categoryId);
      handleClose();

      setCategoriesList(
        categoriesList.filter((category) => category.id != categoryId),
      );
      toast.success(`${categoryName} deleted successfully.`);
    } catch (error) {
      toast.error(`Failed to delete ${categoryName}. Please try again.`);
    }
  };

  useEffect(() => {
    getCategoriesList(currentPage);
  }, [currentPage]);

  return (
    <>
      <Header
        title={"Categories Item"}
        description={
          "You can now add your items that any user can order it from the Application and you can edit"
        }
        imgUrl={headerImg}
      />

      {/* delete modal */}
      <Modal className="p-5" show={show} onHide={handleClose} centered>
        <Modal.Header closeButton className="text-danger"></Modal.Header>
        <Modal.Body className="text-center px-5 py-4 ">
          <DeleteConfirmation deleteItem={"Category"} itemName={categoryName} />
        </Modal.Body>
        <Modal.Footer className="py-4">
          <Button variant="outline-danger" onClick={deleteCategory}>
            Delete this item
          </Button>
        </Modal.Footer>
      </Modal>

      {/* add modal */}
      <Modal
        className="modal p-5"
        show={showAdd}
        onHide={handleCloseAdd}
        centered
      >
        <Modal.Header closeButton className="fw-bold h4">
          Add Category
        </Modal.Header>
        <Modal.Body className="px-4 py-4 ">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="input-group ">
              <input
                {...register("name", { required: "name is required" })}
                type="text"
                className="form-control mt-4 mb-2 py-2 "
                placeholder="Category Name"
              />
            </div>
            {errors.name && (
              <p className="text-danger"> {errors.name.message} </p>
            )}

            <div className="text-end">
              <button className="btn btn-success px-4 mt-4 " type="submit">
                Save
              </button>
            </div>
          </form>
        </Modal.Body>
      </Modal>

      <Banner
        title={"Categories"}
        buttonText={"Add New Category"}
        onAdd={handleShowAdd}
      />

      <div>
        {categoriesList.length > 0 ? (
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">Name</th>
                <th scope="col">Creation Date</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categoriesList.map((category) => (
                <tr key={category.id}>
                  <th scope="row">{category.id}</th>
                  <td>{category.name}</td>
                  <td>{category.creationDate}</td>
                  <td className="pointer">
                    <FontAwesomeIcon
                      icon={faPenToSquare}
                      className="text-warning"
                    />

                    <FontAwesomeIcon
                      onClick={() => handleShow(category)}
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
      </div>

      {/* pagination */}
      <Pagination className="justify-content-center mt-4">
        <Pagination.Prev
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        />

        {[...Array(totalPages)].map((_, index) => (
          <Pagination.Item
            key={index}
            active={currentPage === index + 1}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </Pagination.Item>
        ))}

        <Pagination.Next
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        />
      </Pagination>
    </>
  );
}
