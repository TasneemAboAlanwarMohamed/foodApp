import { faEllipsis } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext, useState } from "react";
import { AuthContext } from "../../../../context/AuthContext";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Col, Row } from "react-bootstrap";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { imgBaseURL } from "../../../../api";



export default function Action({recipe, id, onDelete, onEdit, addToFavs}) {
  const {loginData} = useContext(AuthContext);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return <>
  
  <FontAwesomeIcon icon={faEllipsis} onClick={handleShow} />
  
  
    {loginData?.userGroup == 'SystemUser' ? <Modal  show={show} onHide={handleClose} centered size="lg" >
        <Modal.Header closeButton></Modal.Header>

        <Modal.Body className="px-5 py-4">
        <Row className="g-5 align-items-center">

      {/* Image */}
      <Col md={5}>
        <div className="position-relative">

          <img
            src={`${imgBaseURL}${recipe.imagePath}`}
            alt="recipe"
            className="w-100 rounded-4 object-fit-cover"
            style={{ height: "350px" }}
          />

          <span
            className="badge bg-success position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill"
          >
            {/* <FontAwesomeIcon icon={faHeart} onClick={() => addToFavs(id)}/> */}
          </span>

        </div>
      </Col>

      {/* Content */}
      <Col md={7}>

        <div className="d-flex flex-column h-100">

          {/* Title */}
          <div >
            <div className="d-flex justify-content-between align-items-center">
                <h1 className="fw-bold mb-3 text-dark">
              {recipe.name}
            </h1>
            <FontAwesomeIcon
                className="text-success fs-4 fw-bold pointer"
                    icon={faHeart}
                    onClick={addToFavs}
                  />
            </div>

            <div className="d-flex align-items-center gap-2 flex-wrap small text-muted">

              <span>
                Category :
                <span className="text-success fw-semibold ms-1">
                  {recipe.category[0].name}
                </span>
              </span>

              <span>|</span>

              <span>
                Tag :
                <span className="text-success fw-semibold ms-1">
                  {recipe.tag.name}
                </span>
              </span>

            </div>
          </div>

          {/* Description */}
          <div
            className="border-start border-4 border-success bg-light rounded-3 p-3 mt-4"
          >
            <h6 className="text-muted fw-bold mb-2">
              Description
            </h6>

            <p className="mb-0 text-secondary">
              {recipe.description}
            </p>
          </div>

          {/* Price */}
          <div className="mt-4">

            <span className="text-muted small">
              Price
            </span>

            <h1 className="text-success fw-bold display-4 mb-0">
              {recipe.price}
              <span className="fs-5 text-muted ms-2">
                EGP
              </span>
            </h1>

          </div>

          {/* Button */}
          <Button
            variant="success"
            className="w-50 mt-4 fs-4 fw-semibold py-1 rounded-3"
            onClick={handleClose}
          >
            close Preview
          </Button>

        </div>

      </Col>

    </Row>

        </Modal.Body>
        
      </Modal> : <Modal  show={show} onHide={handleClose} centered size="lg" >
        <Modal.Header closeButton></Modal.Header>

        <Modal.Body className="px-5 py-4">
        <Row className="g-5 align-items-center">

      {/* Image */}
      <Col md={5}>
        <div className="position-relative">

          <img
            src={`${imgBaseURL}${recipe.imagePath}`}
            alt="recipe"
            className="w-100 rounded-4 object-fit-cover"
            style={{ height: "350px" }}
          />

          <span
            className="badge bg-success position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill"
          >
            {/* <FontAwesomeIcon icon={faHeart} onClick={() => addToFavs(id)}/> */}
          </span>

        </div>
      </Col>

      {/* Content */}
      <Col md={7}>

        <div className="d-flex flex-column h-100">

          {/* Title */}
          <div>
            <h1 className="fw-bold mb-3 text-dark">
              {recipe.name}
            </h1>
                
            <div className="d-flex align-items-center gap-2 flex-wrap small text-muted">

              <span>
                Category :
                <span className="text-success fw-semibold ms-1">
                  {recipe.category[0].name}
                </span>
              </span>

              <span>|</span>

              <span>
                Tag :
                <span className="text-success fw-semibold ms-1">
                  {recipe.tag.name}
                </span>
              </span>

            </div>
          </div>

          {/* Description */}
          <div
            className="border-start border-4 border-success bg-light rounded-3 p-3 mt-4"
          >
            <h6 className="text-muted fw-bold mb-2">
              Description
            </h6>

            <p className="mb-0 text-secondary">
              {recipe.description}
            </p>
          </div>

          {/* Price */}
          <div className="mt-4">

            <span className="text-muted small">
              Price
            </span>

            <h1 className="text-success fw-bold display-4 mb-0">
              {recipe.price}
              <span className="fs-5 text-muted ms-2">
                EGP
              </span>
            </h1>

          </div>

          {/* Button */}
          <div className="d-flex">
            <Button
            variant="success"
            className="w-100 me-2 mt-4 fs-4 fw-semibold py-1 rounded-3"
            onClick={onEdit}
          >
            Update
          </Button>
           <Button
            variant="danger"
            className="w-100 mt-4 fs-4 fw-semibold py-1 rounded-3"
            onClick={onDelete}
          >
           Delete
          </Button>
          </div>

        </div>

      </Col>

    </Row>

        </Modal.Body>
        
      </Modal>}
      
  
  </>
}
