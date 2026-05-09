import noDataImage from '../../../../assets/images/no-data.png';

export default function DeleteConfirmation({deleteItem, itemName}) {
  return <>
   
            <img src={noDataImage} alt="deletion modal image" />
            <h4 className="py-3 h5">Delete This {deleteItem} ?</h4>
            <p className="text-muted">are you sure you want to delete <span className="text-danger fw-bold h5">{itemName}</span> ? if you are sure just click on delete it</p>
          
  </>
}
