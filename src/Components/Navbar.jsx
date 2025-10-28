import {Navbar as HeroNavbar, NavbarBrand, NavbarContent, NavbarItem, Button} from "@heroui/react";
import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CounterContext } from "../Context/CounterContext";
import { AuthContext } from "../Context/AuthContext";

export default function Navbar() {
  
  let {isLoggedIn,setIsLoggedIn,setUserData} = useContext(AuthContext);
const navigate =useNavigate();

function logOut() {
  localStorage.removeItem('token');
  setIsLoggedIn(null);
  setUserData(null);
  navigate('/login')
}


let {counter}=useContext(CounterContext)
  return (
     <HeroNavbar>
      <NavbarBrand>
      
        <Link to={'/'} className="font-bold text-inherit">LINKED POSTS {counter}</Link>
      </NavbarBrand>
    
      <NavbarContent justify="end">
       {isLoggedIn?<>
       
       <NavbarItem className="cursor-pointer" onClick={logOut}>
        LogOut
        </NavbarItem>
       <NavbarItem className="cursor-pointer">
          <NavLink to={'/profile'}>Profile</NavLink>
        </NavbarItem>
       </>
       
       :
        <>
          <NavbarItem>
         <NavLink to={'/register'}>SignUp</NavLink>
        </NavbarItem>
        <NavbarItem>
         <NavLink to={'/login'}>SignIn</NavLink>
        </NavbarItem>
       </>
        }
      
      </NavbarContent>
    </HeroNavbar>
  )
}
