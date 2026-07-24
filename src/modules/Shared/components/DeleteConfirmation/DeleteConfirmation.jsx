import noDataImage from '../../../../assets/images/no-data.png';
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";

export default function DeleteConfirmation({
  show,
  onClose,
  onConfirm,
  deleteItem,
  itemName,
}) {
  return <>
   
        <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton />

      <Modal.Body className="text-center">
        <img src={noDataImage} alt="delete" />

        <h4 className="py-3 h5">
          Delete This {deleteItem}?
        </h4>

        <p className="text-muted">
          Are you sure you want to delete{" "}
          <span className="text-danger fw-bold">{itemName}</span>?
        </p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="danger" onClick={onConfirm}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  </>
}
