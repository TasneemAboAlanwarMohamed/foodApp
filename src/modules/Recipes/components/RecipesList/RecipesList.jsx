import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/header.png";
import Banner from "../../../Shared/components/Banner/Banner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faPenToSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import SearchInput from "../../../Shared/components/SearchInput/SearchInput";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { deleteRecipe, getRecipes } from "../../../../api/modules/recipes";
import NoData from "../../../Shared/components/NoData/NoData";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import { useNavigate } from "react-router-dom";
import Action from "../../../Shared/components/Action/Action";
import { createFavs } from "../../../../api/modules/users";
import { imgBaseURL } from "../../../../api";
import { Pagination } from "react-bootstrap";

export default function RecipesList() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  const [recipeName, setRecipeName] = useState("");
  const [recipeId, setRecipeId] = useState(0);

  // delete modal
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = (recipe) => {
    setRecipeId(recipe.id);
    setRecipeName(recipe.name);
    setShow(true);
  };

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // get recipes list

  const [recipesList, setRecipesList] = useState([]);

  const getRecipesList = async (page) => {
    try {
      const response = await getRecipes(page);
      setRecipesList(response.data.data);
      setTotalPages(response.data.totalNumberOfPages);
    } catch (error) {
      toast.error(`Failed to fetch recipes. Please try again.`);
    }
  };

  // delete recipe
  const DeleteRecipes = async () => {
    try {
      const respose = await deleteRecipe(recipeId);
      setRecipesList(recipesList.filter((recipe) => recipe.id != recipeId));
      handleClose();
      toast.success(`${recipeName} deleted successfully 🎉`);
    } catch (error) {
      toast.error(`Failed to delete ${recipeName}. Please try again.`);
    }
  };

  // add to favs
  const addToFavs = async (id) => {
    try {
      const response = await createFavs({
        recipeId: id,
      });
      console.log(response);

      toast.success(`added to favourites`);
    } catch (error) {
      toast.error(`failed to add`);
    }
  };

  // filtration
  const filteredRecipes = recipesList.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  useEffect(() => {
    getRecipesList(currentPage);
  }, [currentPage]);

  return (
    <>
      <Header
        title={"Recipes Items"}
        description={
          "You can now add your items that any user can order it from the Application and you can edit"
        }
        imgUrl={headerImg}
      />

      <Banner
        title={"Recipe"}
        buttonText={"Add New Item"}
        onAdd={() => navigate("/dashboard/recipe-data")}
      />

      {/* delete modal */}
      <Modal className="p-5" show={show} onHide={handleClose}>
        <Modal.Header closeButton className="text-danger"></Modal.Header>
        <Modal.Body className="text-center px-5 py-4 ">
          <DeleteConfirmation deleteItem={"Recipe"} itemName={recipeName} />
        </Modal.Body>
        <Modal.Footer className="py-4">
          <Button variant="outline-danger" onClick={DeleteRecipes}>
            Delete this item
          </Button>
        </Modal.Footer>
      </Modal>

      <div>
        <div className="container-fluid">
          <div className="row">
          <div className="col-md-6">
            <SearchInput
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <InputGroup className="mb-3 tag-input ">
              <FontAwesomeIcon className="tag-icon" icon={faAngleDown} />
              <Form.Control
                placeholder="Tag "
                aria-label="tag"
                aria-describedby="basic-addon1"
              />
            </InputGroup>
          </div>

          <div className="col-md-2">
            <InputGroup className="mb-3 tag-input ">
              <FontAwesomeIcon className="tag-icon" icon={faAngleDown} />
              <Form.Control
                placeholder="Category "
                aria-label="category"
                aria-describedby="basic-addon1"
              />
            </InputGroup>
          </div>
        </div>
        </div>
      </div>

      {filteredRecipes.length > 0 ? (
        <table className="table table-striped table-hover align-middle">
          <thead>
            <tr>
              <th scope="col">Item Name</th>
              <th scope="col">Image</th>
              <th scope="col">Price</th>
              <th scope="col">Description</th>
              <th scope="col">tag</th>
              <th scope="col">Category</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecipes.map((recipe) => (
              <tr key={recipe.id}>
                <th scope="row"> {recipe.name} </th>
                <td>
                  {recipe.imagePath ? (
                    <img
                      className="table-img"
                      src={`${imgBaseURL}${recipe.imagePath}`}
                      alt={`${recipe.name} image`}
                    />
                  ) : (
                    <span>No Image</span>
                  )}
                </td>
                <td>{recipe.price}</td>
                <td>{recipe.description}</td>
                <td>{recipe.tag.name}</td>
                <td>{recipe.category[0].name}</td>

                <td className="pointer">
                  {" "}
                  <Action
                    recipe={recipe}
                    id={recipe.id}
                    addToFavs={() => addToFavs(recipe.id)}
                    onDelete={() => handleShow(recipe)}
                    onEdit={() =>
                      navigate(`/dashboard/recipe-data/${recipe.id}`)
                    }
                  />{" "}
                </td>
                
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <NoData />
      )}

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
