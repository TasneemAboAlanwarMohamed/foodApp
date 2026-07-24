import Header from "../../../Shared/components/Header/Header";
import headerImg from '../../../../assets/images/header.png';
import SearchInput from "../../../Shared/components/SearchInput/SearchInput";
import { faAngleDown, faHeartBroken } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Form, InputGroup, Modal } from "react-bootstrap";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { DeleteFavorite, GetFavorites } from "../../../../api/modules/favorites";
import NoData from "../../../Shared/components/NoData/NoData";
import { imgBaseURL } from "../../../../api";
import { toast } from "react-toastify";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";


export default function FavList() {
 const [favId, setFavId] = useState(0);
  // delete modal
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = (fav) =>
    {
      setFavId(fav.id)
      setShow(true);
    } 
  
  const [searchValue, setSearchValue] = useState('');

  const [favsList, setFavsList] = useState([]);

  const getFavs = async (data) => {
    try {
      const response = await GetFavorites();
      setFavsList(response.data.data)
    
    } catch (error) {
      toast.error('something went wrong!')
      
    }
  }

  const deleteFavorite = async (id) => {
    try {
      const response = await DeleteFavorite(id);
      handleClose();
      setFavsList(favsList.filter((fav) => fav.id != id));
      toast.success('item deleted successfully');
    
    } catch (error) {
       toast.error('failed to delete item!')
    }
  }

  useEffect(() => {
    getFavs();
  }, []);

    // filtration
  const filteredFavs = favsList.filter((fav) =>
    fav.recipe.name.toLowerCase().includes(searchValue.toLowerCase()),
  );


  return<>
    <Header title={'Favorite Items'} 
    description={'You can now add your items that any user can order it from the Application and you can edit'}
    imgUrl={headerImg}
    />

    <div className="mt-4">
            <div className="row">
              <div className="col-md-6">
                <SearchInput value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
              </div>
    
              <div className="col-md-2">
                <InputGroup className="mb-3 tag-input ">
                  <FontAwesomeIcon className="tag-icon" icon={faAngleDown} />
                  <Form.Control
                    placeholder="Plan Type "
                    aria-label="tag"
                    aria-describedby="basic-addon1"
                  />
                </InputGroup>
              </div>
    
              <div className="col-md-2">
                <InputGroup className="mb-3 tag-input ">
                  
                  <Form.Control
                    placeholder="Plan Price "
                    aria-label="category"
                    aria-describedby="basic-addon1"
                  />
                </InputGroup>
              </div>
            </div>
          </div>

           {/* delete modal */}
      <Modal className="p-5" show={show} onHide={handleClose}>
        <Modal.Header closeButton className="text-danger"></Modal.Header>
        <Modal.Body className="text-center px-5 py-4 ">
          <DeleteConfirmation deleteItem={"Recipe"} itemName={'this recipe'} />
        </Modal.Body>
        <Modal.Footer className="py-4">
          <Button variant="outline-danger" onClick={() => deleteFavorite(favId)} >
            Delete this item
          </Button>
        </Modal.Footer>
      </Modal>

     {favsList.length > 0 ? <div className="container mt-3">
      <div className="row">
        {filteredFavs.map(fav => <div key={fav.id} className="col-md-4">
          <div className="favs rounded rounded-4 shadow-sm text-center ">
            <FontAwesomeIcon onClick={() => handleShow(fav)}  icon={faHeart} className="heart-icon text-success pointer"/>
            <div className="overflow-hidden ">
              {fav.recipe.imagePath? <img className="w-75 rounded rounded-4" src={`${imgBaseURL}${fav.recipe.imagePath}`} alt="" /> :
              <span>No Image</span>}
            </div>
            <div className="p-4">
              <h3 className="">  {fav.recipe.name}</h3>
            <p className="h5">{fav.recipe.description}</p>
            </div>
          </div>
        </div>)}
      </div>
      </div> : <NoData/>}    
    </>
}
