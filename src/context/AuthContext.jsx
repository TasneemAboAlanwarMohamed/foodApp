import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

export default function AuthContextProvider(props) {
    const [loginData, setLoginData] = useState(null);

  const saveLoginData = () => {
    const encodedToken = localStorage.getItem('token');
    
   if(encodedToken){
     const decodedToken = jwtDecode(encodedToken);
    setLoginData(decodedToken);
  
   }
  }

  useEffect(() => {
   if(localStorage.getItem('token')){
    saveLoginData();
   }
  }, []);

  return <AuthContext.Provider value={{saveLoginData, loginData, setLoginData}}>

    {props.children}
  </AuthContext.Provider>
  

}