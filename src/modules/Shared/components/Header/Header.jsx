

export default function Header({title, description, imgUrl, className=''}) {
  return<>
 
   <div className="header-bg text-white rounded rounded-4 mt-3  ">
    <div className="container-fluid">
      <div className='row align-items-center ' >
        <div className="col-md-8 d-flex align-items-center">
          <div className='p-5'>
            <h2>
              {title}
            </h2>

            <p className='py-2'> {description} </p>
          </div>
        </div>

        <div className="col-md-4 text-center ">
          <img src={imgUrl} alt="header-image" />
        </div>

      </div>
    </div>
  </div>

  
  
  </>
}
