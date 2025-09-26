import React, {useContext, useState} from 'react'
import { useForm } from 'react-hook-form';
import * as zod from 'zod';
import { zodResolver } from "@hookform/resolvers/zod"
import axios from 'axios';
import { BeatLoader } from "react-spinners";
import { Link, useNavigate } from 'react-router-dom';
import { authContext } from '../../contexts/AuthContext';


const schema = zod.object({
  
  email: zod.email("Invalid Email!"),

  password: zod.string().nonempty('password is required').regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
     "Password should have capital letters, numbers and special character!"),

})




export default function Login() {

  

  const {handleSubmit, register, formState, setError, getValues, watch } = useForm({ 
    defaultValues: {
      
      email: "",
      password: "",
      
    },

    mode: 'onBlur',

    resolver: zodResolver(schema)
  }); 

  
  const [isLoading, setisLoading] = useState(false);
  // const [successMessage, setSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);


  // hook for navigate user => useNavigate

  const navigate = useNavigate();
  const {insertUserToken} = useContext(authContext);

  async function myHandleSubmit(data){

    setisLoading(true);
    axios.post('https://linked-posts.routemisr.com/users/signin', data)
    .then( function ( x ){
      //  console.log(x.data.message);

      const token =x.data.token; 
      // console.log(x.data.token);
      insertUserToken(token);
      localStorage.setItem('tkn', token);
      // sweet alert or navigate user to login page
      //  setSuccessMessage(true);
       setisLoading(false);
       navigate('/home');
       
      //  setTimeout(() => {
      //   setSuccessMessage(false);
      //  } , 2000);

    } )
    .catch( function ( x ){
      //  console.log(x.response.data.error);
       // Alert message
      
       setErrorMessage(x.response.data.error);
       setTimeout(() => {
        setErrorMessage(null);
       }, 2000);

       setisLoading(false);

    } );
    
  }


  return (
    <>
    
    <div className="container w-3/4 m-auto flex flex-wrap h-screen bg-[#F2F4F7] items-center">

      <div className="left-part md:w-1/2 w-full p-5">
        <h1 className='text-[#0866FF] text-5xl font-bold my-2.5'>Lamasocial</h1>
        <p className='text-2xl'>Connect with friends and the world around you on lamasocial.</p>
      </div>


      <form onSubmit={handleSubmit( myHandleSubmit )} className='right-part flex flex-col items-start p-5 md:w-1/2 w-full bg-white rounded-2xl '>

        

        <div className=" mb-1.5 w-full ">
          <input {...register('email')} id="email" type="email" className=' p-2 border  rounded my-1.5 w-full ' placeholder='email'/>

          {formState.errors.email && formState.touchedFields.email &&  <p className='text-red-600'> {formState.errors.email?.message} </p> }
        </div>

        <div className=" mb-1.5 w-full ">
          <input {...register('password')} id="password" type="password" className=' p-2 border  rounded my-1.5 w-full ' placeholder='password'/>

          {formState.errors.password && formState.touchedFields.password && <p className='text-red-600'>{formState.errors.password.message}</p>}
          
        </div>

        

          {/* {successMessage && <p className='text-green-500 text-center w-full'>Success</p>} */}
          {errorMessage != null ? <p className='text-red-500 text-center w-full'>{errorMessage}</p> : null}

        <button type="submit" className=' w-full bg-[#0866FF]  cursor-pointer text-white p-2.5 rounded-xl hover:bg-[#045ae3] duration-500 my-2.5'> 
          {isLoading ? <BeatLoader color="#ffffff" /> : "Log In"}
        </button>
        
        <Link to='/register' className=' text-center w-1/2 mx-auto bg-green-500  cursor-pointer text-white p-2.5 rounded-xl hover:bg-green-700 duration-500 my-2.5'>
            Create a New Account
        </Link>
      

      </form>
    </div>
    
    </>
  )
}
