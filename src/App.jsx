import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import AuthLayout from "./modules/Shared/components/AuthLayout/AuthLayout";
import NotFound from "./modules/Shared/components/NotFound/NotFound";
import Login from "./modules/Authentication/components/Login/Login";
import Register from "./modules/Authentication/components/Register/Register";
import ResetPassword from "./modules/Authentication/components/ResetPassword/ResetPassword";
import ForgetPassword from "./modules/Authentication/components/ForgetPassword/ForgetPassword";
import VerifyAccount from "./modules/Authentication/components/VerifyAccount/VerifyAccount";
import MasterLayout from "./modules/Shared/components/MasterLayout/MasterLayout";
import Dashboard from "./modules/Dashboard/components/Dashboard/Dashboard";
import RecipesList from "./modules/Recipes/components/RecipesList/RecipesList";
import RecipeData from "./modules/Recipes/components/RecipeData/RecipeData";
import CategoriesList from "./modules/Categories/components/CategoriesList/CategoriesList";
import UsersList from "./modules/Users/components/UsersList/UsersList";
import FavList from "./modules/Favoutites/components/FavList/FavList";
import { Bounce, ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import ProtectedRoute from "./modules/Shared/components/ProtectedRoute/ProtectedRoute";

function App() {

 

  const routes = createBrowserRouter([
    {
      path: "",
      element: <AuthLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Login/> },
        { path: "login", element: <Login/> },
        { path: "register", element: <Register /> },
        { path: "reset-pass", element: <ResetPassword /> },
        { path: "forget-pass", element: <ForgetPassword /> },
        { path: "verify-account", element: <VerifyAccount /> },
      ],
    },

    {
      path: "dashboard",
      element: <ProtectedRoute><MasterLayout/> </ProtectedRoute>,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: "", element: <Dashboard /> },
        { path: "recipes", element: <RecipesList /> },
        { path: "recipe-data", children:[
          { index: true, element: <RecipeData /> },
          {path: ":id", element: <RecipeData /> }
        ] },
        { path: "categories", element: <CategoriesList /> },
        { path: "users", element: <UsersList /> },
        { path: "favourites", element: <FavList /> },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
}

export default App;
