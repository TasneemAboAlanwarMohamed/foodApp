// import Header from "../../../Shared/components/Header/Header";
// import headerImg from "../../../../assets/images/header.png";
// import RecipeMealsBanner from "../../../Shared/components/RecipeMealsBanner/RecipeMealsBanner";
// import { useNavigate, useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { getCategory } from "../../../../api/modules/categories";
// import { getTags } from "../../../../api/modules/tags";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faAngleDown, faArrowUpFromBracket } from "@fortawesome/free-solid-svg-icons";
// import { useForm } from "react-hook-form";
// import { createRecipe } from "../../../../api/modules/recipes";

// export default function RecipeData() {
//   const navigate = useNavigate();

//   const {id} = useParams();
//   const isEdit = !!id ;

//   const [loading, setLoading] = useState(false);

//   const appendToFormData = (data) => {
//     const formData = new FormData();
//     formData.append('name', data.name);
//     formData.append('description', data.description);
//     formData.append('price', data.price);
//     formData.append('tagId',Number(data.tagId));
//     formData.append('categoriesIds', data.categoriesIds);
//     formData.append('recipeImage', data.recipeImage[0]);
//     return formData;
//   }

//   const {
//       register,
//       formState: { errors },
//       handleSubmit,
//     } = useForm();
  

//    const onSubmit = async (data) => {
//     const recipeData = appendToFormData(data);
    
//       try {
//         const response = await createRecipe(recipeData);
//         navigate('/dashboard/recipes');
//         toast.success(`Recipe added successfully 🎉`);

//       } catch (error) {
//         toast.error(error.response?.data?.message || `Failed to add recipe. Please try again.`);
//       }
//     };

//   // get categories list
//   const [categories, setCategories] = useState([]);

//   const getCategories = async () => {
//     try {
//       const response = await getCategory();
//       setCategories(response.data.data);
//     } catch (error) {
//       // toast.error(`Failed to fetch categories list. Please try again.`);
//     }
//   };

//   // get tags list

//   const [tagsList, setTagsList] = useState([]);
//   const getTagsList = async () => {
//     try {
//       const response = await getTags();
//       setTagsList(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getCategories();
//     getTagsList();
//   }, []);

//   return (
//     <>
//       <RecipeMealsBanner
//         title={"Fill the"}
//         buttonText={"All Recipes"}
//         navigate={() => navigate("/Dashboard/recipes")}
//       />

//       <form className="w-75 m-auto mt-5" onSubmit={handleSubmit(onSubmit)}>
//         <div className="input-group">
//           <input
//           {...register('name', { required: "Recipe name is required" })}
//             type="text"
//             className="form-control mt-4 mb-2 py-2 "
//             placeholder="Recipe Name"
//           />
//         </div>
//         {errors.name && (
//               <span className="text-danger"> {errors.name.message} </span>
//             )}

//         <div className="input-group tag">
//           <select
//            {...register('tagId', { required: "Tag is required" })}
//            className="form-control mt-2 mb-2 py-2 ">
//             <option disabled selected hidden value='' >Tag</option>
//             {tagsList.map(tag => (<option key={tag.id} value={tag.id}>{tag.name}</option>))}
//             <FontAwesomeIcon className="arrow-down" icon={faAngleDown} />
//           </select>
//         </div>
//         {errors.tagId && (
//               <span className="text-danger"> {errors.tagId.message} </span>
//             )}

//         <div className="input-group">
//           <input
//             {...register('price', { required: "Price is required" })}
//             type="number"
//             className="form-control mt-2 mb-2 py-2 "
//             placeholder="Price"
//           />
//         </div>
//         {errors.price && (
//               <span className="text-danger"> {errors.price.message} </span>
//             )}

//         <div className="input-group tag">
//           <select
//           {...register('categoriesIds', { required: "Category is required" })}
//           name="" id="" className="form-control mt-2 mb-2 py-2 ">
//             <option disabled selected hidden>Category</option>
//             {categories.map(category => (<option key={category.id} value={category.id}>{category.name}</option>))}
            
//             <FontAwesomeIcon className="arrow-down" icon={faAngleDown} />
//           </select>
//         </div>
//         {errors.categoriesIds && (
//               <span className="text-danger"> {errors.categoriesIds.message} </span>
//             )}

//         <div className="input-group">
//           <textarea
//            {...register('description', { required: "Description is required" })}
//             type="text"
//             className="form-control mt-2 mb-2 py-2 "
//             placeholder="Description"
//           ></textarea>
//         </div>
//         {errors.description && (
//               <span className="text-danger"> {errors.description.message} </span>
//             )}

//           <div className="input-group">
//           <input
//             {...register('recipeImage')}
//             type="file"
//             className="form-control mt-2 mb-2 py-2 "
//             placeholder="Recipe Image"
//           />
//         </div>
//         {errors.recipeImage && (
//               <span className="text-danger"> {errors.recipeImage.message} </span>
//             )}

//          {/* <div className="drag-file text-center mt-2 py-2">
//           <FontAwesomeIcon className="h4 " icon={faArrowUpFromBracket} />
//           <p>Drag & Drop or <span className="text-success fw-bold">Choose an Item Image</span> to Upload</p>
//           </div>  */}

//           <div className="btns my-4 text-end">
//             <button className="btn btn-outline-success px-5 me-5">Cancel</button>
//             <button className="btn btn-success px-4">Save</button>
//             </div>  
//       </form>
//     </>
//   );
// }

import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/header.png";
import RecipeMealsBanner from "../../../Shared/components/RecipeMealsBanner/RecipeMealsBanner";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getCategory } from "../../../../api/modules/categories";
import { getTags } from "../../../../api/modules/tags";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { useForm } from "react-hook-form";
import { createRecipe, UpdateRecipe, getRecipeById } from "../../../../api/modules/recipes";

export default function RecipeData() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [loading, setLoading] = useState(isEdit);
  const [categories, setCategories] = useState([]);
  const [tagsList, setTagsList] = useState([]);

  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
  } = useForm();

 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, tagsRes] = await Promise.all([getCategory(), getTags()]);
        setCategories(categoriesRes.data.data);
        setTagsList(tagsRes.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

 
  useEffect(() => {
    if (!isEdit) return;

    const fetchRecipe = async () => {
      try {
        const response = await getRecipeById(id);
        const data = response.data;

        setValue("name", data.name);
        setValue("description", data.description);
        setValue("price", data.price);
        setValue("tagId", data.tagId);
        setValue("categoriesIds", data.categoriesIds);
      } catch (error) {
        // toast.error("Failed to load recipe data.");
        console.log(error);
        
      }
    };
    fetchRecipe();
  }, [id]);

  const appendToFormData = (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", data.price);
    formData.append("tagId", Number(data.tagId));
    formData.append("categoriesIds", data.categoriesIds);
    if (data.recipeImage?.[0]) {
      formData.append("recipeImage", data.recipeImage[0]);
    }
    return formData;
  };


  const onSubmit = async (data) => {
    setLoading(true);
    const recipeData = appendToFormData(data);

    try {
      if (isEdit) {
        await UpdateRecipe(id, recipeData);
        toast.success("Recipe updated successfully ✨");
      } else {
        await createRecipe(recipeData);
        toast.success("Recipe added successfully 🎉");
      }
      navigate("/dashboard/recipes");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <RecipeMealsBanner
        title={isEdit ? 'Edit the' : 'Fill the'}
        buttonText={"All Recipes"}
        navigate={() => navigate("/Dashboard/recipes")}
      />

      {/* <form className="w-75 m-auto mt-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group">
          <input
            {...register("name", { required: "Recipe name is required" })}
            type="text"
            className="form-control mt-4 mb-2 py-2"
            placeholder="Recipe Name"
          />
        </div>
        {errors.name && <span className="text-danger">{errors.name.message}</span>}

        <div className="input-group tag">
          <select
            {...register("tagId", { required: "Tag is required" })}
            className="form-control mt-2 mb-2 py-2"
          >
            <option disabled hidden value="">Tag</option>
            {tagsList.map((tag) => (
              <option key={tag.id} value={tag.id}>{tag.name}</option>
            ))}
          </select>
          
        </div>
        {errors.tagId && <span className="text-danger">{errors.tagId.message}</span>}

        <div className="input-group">
          <input
            {...register("price", { required: "Price is required" })}
            type="number"
            className="form-control mt-2 mb-2 py-2"
            placeholder="Price"
          />
        </div>
        {errors.price && <span className="text-danger">{errors.price.message}</span>}

        <div className="input-group tag">
          <select
            {...register("categoriesIds", { required: "Category is required" })}
            className="form-control mt-2 mb-2 py-2"
          >
            <option disabled hidden value="">Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          
        </div>
        {errors.categoriesIds && <span className="text-danger">{errors.categoriesIds.message}</span>}

        <div className="input-group">
          <textarea
            {...register("description", { required: "Description is required" })}
            className="form-control mt-2 mb-2 py-2"
            placeholder="Description"
          />
        </div>
        {errors.description && <span className="text-danger">{errors.description.message}</span>}

        <div className="input-group">
          <input
            {...register("recipeImage")}
            type="file"
            className="form-control mt-2 mb-2 py-2"
          />
        </div>

        <div className="btns my-4 text-end">
          <button
            type="button"
            onClick={() => navigate("/dashboard/recipes")}
            className="btn btn-outline-success px-5 me-5"
          >
            Cancel
          </button>
          <button className="btn btn-success px-4" disabled={loading}>
            {loading ? "Saving..." : isEdit ? "Update" : "Save"}
          </button>
        </div>
      </form> */}

      <form className="w-75 m-auto mt-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group">
          <input
            {...register("name", { required: "Recipe name is required" })}
            type="text"
            className="form-control mt-4 mb-2 py-2"
            placeholder="Recipe Name"
          />
        </div>
        {errors.name && <span className="text-danger">{errors.name.message}</span>}

        <div className="input-group tag">
          <select
            {...register("tagId", { required: "Tag is required" })}
            className="form-control mt-2 mb-2 py-2"
          >
            <option disabled hidden value="">Tag</option>
            {tagsList.map((tag) => (
              <option key={tag.id} value={tag.id}>{tag.name}</option>
            ))}
          </select>
          
        </div>
        {errors.tagId && <span className="text-danger">{errors.tagId.message}</span>}

        <div className="input-group">
          <input
            {...register("price", { required: "Price is required" })}
            type="number"
            className="form-control mt-2 mb-2 py-2"
            placeholder="Price"
          />
        </div>
        {errors.price && <span className="text-danger">{errors.price.message}</span>}

        <div className="input-group tag">
          <select
            {...register("categoriesIds", { required: "Category is required" })}
            className="form-control mt-2 mb-2 py-2"
          >
            <option disabled hidden value="">Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          
        </div>
        {errors.categoriesIds && <span className="text-danger">{errors.categoriesIds.message}</span>}

        <div className="input-group">
          <textarea
            {...register("description", { required: "Description is required" })}
            className="form-control mt-2 mb-2 py-2"
            placeholder="Description"
          />
        </div>
        {errors.description && <span className="text-danger">{errors.description.message}</span>}

        <div className="input-group">
          <input
            {...register("recipeImage")}
            type="file"
            className="form-control mt-2 mb-2 py-2"
          />
        </div>

        <div className="btns my-4 text-end">
          <button
            type="button"
            onClick={() => navigate("/dashboard/recipes")}
            className="btn btn-outline-success px-5 me-5"
          >
            Cancel
          </button>
          <button className="btn btn-success px-4" disabled={loading}>
            {loading ? "Saving..." : isEdit ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </>
  );
}
