import noDataImage from '../../../../assets/images/no-data.png';

export default function NoData() {
  return <>
  
  <div className=' text-center p-3'>
    <img className='' src={noDataImage} alt="No Data Available" />
    <h5 className='pt-4 fw-bold'>No Data !</h5>
    <p className='text-muted'>are you sure you want to delete this item ? if you are sure just <br/> click on delete it</p>
  </div>
  
  </>
}
