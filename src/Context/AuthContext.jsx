import React, { createContext, useEffect, useState } from 'react'
//import { get } from 'react-hook-form';
import { getUserDataApi } from '../Services/authServices';
import { uploadProfilePhotoApi } from '../Services/userServices';




export const AuthContext= createContext();

export default function AuthContextProvider({children}) {

    const[isLoggedIn,setIsLoggedIn]=useState(localStorage.getItem('token')!=null);
    const[userData,setUserData]=useState(null);
    const[profilePhoto,setProfilePhoto]=useState(null);


  async function uploadProfileData(file) {
    const formData=new FormData();
   
    formData.append('image',file);

    const response= await uploadProfilePhotoApi(formData);
    if(response.message){
      setProfilePhoto(URL.createObjectURL(file));
    }
  }



   async function getLoggedUserData() {
    
      const response = await getUserDataApi();
      if (response.message) {
        setUserData(response.user) 
      }

   }
useEffect(()=>{

  if (isLoggedIn) {
      getLoggedUserData();
  }
 
},[isLoggedIn])

  return <AuthContext.Provider value={{isLoggedIn,setIsLoggedIn,userData,setUserData}}>
  {children}
  </AuthContext.Provider>
   
  
}
