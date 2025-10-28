import { Button, Input, Select, SelectItem } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form';
// import * as zod from 'zod'
import { sendLoginData } from '../Services/authServices';
import { Link, useNavigate } from 'react-router-dom';
import { schema } from '../Schema/loginSchema';
import { AuthContext } from '../Context/AuthContext';




export default function Login() {
const[loading,setLoading]=useState(false);
const[apiError,setApiError]=useState(null);


const {handleSubmit,register,formState:{errors,touchedFields}}= useForm({   //x is object contain  methods
  defaultValues:{
    email:'',
    password:''
  },
  resolver:zodResolver(schema),
  mode:'onBlur',
  reValidateMode:'onBlur'
})
const navigate= useNavigate();


  let {setIsLoggedIn} = useContext(AuthContext);



 async function signUp(userData){
  setLoading(true);

const response=  await sendLoginData(userData);
if (response.message) {
  localStorage.setItem('token',response.token);
  setIsLoggedIn(true);
     navigate('/');
}else{
  setApiError(response.error)
}
setLoading(false);

  
}




  return (
    <>
   <div className="bg-white rounded-3xl shadow-2xl py-10 px-6 min-w-md">
      <h1 className='text-3xl mb-4 text-center'>Login Now</h1>

      <form  onSubmit={handleSubmit(signUp)} className="flex flex-col gap-4">
        
        
         <Input isInvalid={Boolean(errors.email && touchedFields.email)} errorMessage={errors.email?.message} variant='bordered' label="Email" {...register('email')} type="email" />
         
         <Input isInvalid={Boolean(errors.password && touchedFields.password)} errorMessage={errors.password?.message} variant='bordered' label="password" {...register('password')} type="password" />
         
       
        <Button isLoading={loading} type='submit'>Login</Button>
        <div>if you have not an account, <Link to={'/register'} className='text-blue-700'>Sign Up</Link> </div>
        {apiError && <span className='text-center text-red-500'>{apiError}</span>}
      </form>
   </div>
    </>
  )
}
