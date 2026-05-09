import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


export default function RecipeMealsBanner({title, buttonText, navigate}) {
  return <>
  <div className="banner-container py-3 px-4 rounded rounded-4 mt-4">
    <div className="row align-items-center">
        <div className="col-md-6 p-4">
            <h3> {title} <span className="recipe">Recipes</span> !</h3>
            <p>you can now fill the meals easily using the table and form , <br/> click here and sill it with the table !</p>
        </div>

     <div className="col-md-6 text-end">
           <button onClick={navigate} className="btn btn-success px-5 py-2 fw-bold">
            {buttonText}
            <FontAwesomeIcon className="ps-3" icon={faArrowRight} />
        </button>
     </div>
    </div>
  </div>
  
  </>
}
