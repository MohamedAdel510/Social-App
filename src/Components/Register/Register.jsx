import React, {useState} from 'react'
import { useForm } from 'react-hook-form';
import * as zod from 'zod';
import { zodResolver } from "@hookform/resolvers/zod"
import axios from 'axios';
import { BeatLoader } from "react-spinners";
import { Link, useNavigate } from 'react-router-dom';


const schema = zod.object({
  name: zod.string("Named must be string").nonempty("Name is required").min(3, "Name must be more than 3 character!")
  .max(15, "Name must be less than 15 character!"),
  email: zod.email("Invalid Email!"),
  password: zod.string().nonempty('password is required').regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
     "Password should have capital letters, numbers and special character!"),
  rePassword: zod.string().regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
     "Password should have capital letters, numbers and special character!"),
  dateOfBirth: zod.coerce.date('invalid date!').refine(  function(value) {
      return new Date().getFullYear() - value.getFullYear() >= 18 ? true : false;
  } ),
  gender: zod.enum(["male", "female"], "Gender is invalid") 
}).refine(  function(value) {
  if(value.password != value.rePassword){
    return false;
  }
  return true;
}, "Passwords are incompatable");




export default function Register() {

  // function hundleSubmit(e){
   
  //     e.preventDefault();
  // }

  // function handleChange(e){
  //   console.log(e.target.value);
  //   setUserName(e.target.value);
  // }

  // const inputname = document.querySelector('#name');  // selecting is not react frendley 

  // const [userName, setUserName] = useState("Name");

  const {handleSubmit, register, formState, setError, getValues, watch } = useForm({ 
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },

    mode: 'onBlur',

    resolver: zodResolver(schema)
  }); 

  // const curentYear = new Date();
  // console.log(curentYear.getFullYear());
  // console.log(formState.errors);
  
  const [isLoading, setisLoading] = useState(false);
  // const [successMessage, setSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);


  // hook for navigate user => useNavigate

  const navigate = useNavigate();

  // console.log(formState.isLoading, formState.isSubmitted, formState.isSubmitting);
  


  async function myHandleSubmit(data){
    // console.log("Register....");
    console.log(data);

    // if(data.rePassword != data.password){
    //   setError('rePassword', {
    //     message: "Not Mathced!"
    //   });
    // }
    setisLoading(true);
    axios.post('https://linked-posts.routemisr.com/users/signup', data)
    .then( function ( x ){
      //  console.log(x.data.message);

      // sweet alert or navigate user to login page
      //  setSuccessMessage(true);
       setisLoading(false);
       navigate('/login');
       
      //  setTimeout(() => {
      //   // setSuccessMessage(false);
      //  } , 2000);

    } )
    .catch( function ( x ){
      //  console.log(x.response.data.error);
       // Alert message

       setErrorMessage(x.response.data.error);
       setTimeout(() => {
        setErrorMessage(null);
       }, 3000);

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
          <input {...register('name'
          // , {
          //   required: {
          //     value: true,
          //     message: "Name is required!"
          //   },

          //   maxLength: {
          //     value: 15,
          //     message: "Name must be less than 15 character!"
          //   },

          //   minLength: {
          //     value: 3,
          //     message: "Name must be more than 3 character!"
          //   }

          // }
          )}  id="name" type="text" className=' p-2 border  rounded my-1.5 w-full ' placeholder='Username'/>

          {formState.errors.name && formState.touchedFields.name &&  <p className='text-red-600'> {formState.errors.name?.message} </p> }
         
        </div>

        <div className=" mb-1.5 w-full ">
          <input {...register('email'
          // , {
          //   required: {
          //     value: true,
          //     message: "Email is required"
          //   },

          //   validate : function (value){
          //     if( value.includes('@') ){
          //       return true;
          //     }
          //     return "Invalid Email!";
          //   },

          //   pattern: {
          //     value: /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
          //     message: "Invalid Email!"
          //   }

          // }
          )} id="email" type="email" className=' p-2 border  rounded my-1.5 w-full ' placeholder='email'/>

          {formState.errors.email && formState.touchedFields.email &&  <p className='text-red-600'> {formState.errors.email?.message} </p> }
        </div>

        <div className=" mb-1.5 w-full ">
          <input {...register('password'
          // ,{
          //   required: {
          //     value: true,
          //     message: "Password is required!"
          //   },

          //   pattern: {
          //     value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
          //     message: "Password must have capital letters, numbers and spcial characters!"
          //   }
          // }
          )} id="password" type="password" className=' p-2 border  rounded my-1.5 w-full ' placeholder='password'/>

          {formState.errors.password && formState.touchedFields.password && <p className='text-red-600'>{formState.errors.password.message}</p>}
          
        </div>

        <div className=" mb-1.5 w-full ">
          <input {...register('rePassword'
          // , {
          //   validate: function (value){
          //       //  value => rePassword == needs =>  value of Password
          //       if(value != getValues('password')){
          //         return "Not Matched!";
          //       }
          //       return true;
          //   }
          // }
          )} id="rePassword" type="password" className=' p-2 border  rounded my-1.5 w-full ' placeholder='Confirm password'/>
          {formState.errors.rePassword && <p className='text-red-600'>{formState.errors.rePassword.message}</p> }
          
        </div>

        <div className=" mb-1.5 w-full ">
          <input {...register('dateOfBirth'
          // , {
          //   required: {
          //     value: true,
          //     message: "Date is Required!"
          //   },

          //   valueAsDate: true,

          //   validate: function(value){
          //     const currenDate = new Date().getFullYear();
          //     if(currenDate - value.getFullYear() >= 18){
          //       return true;
          //     }
          //     return "Age must be 18 years or older";
          //   }

          // }
          )} id="dateOfBirth" type="date" className=' p-2 border  rounded my-1.5 w-full ' placeholder='Confirm password'/>

          {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth && <p className='text-red-600'>{formState.errors.dateOfBirth.message}</p> }
          
        </div>

        <div className=" mb-1.5">
          <input {...register('gender'
          // , {
          //   required: {
          //     value: true,
          //     message: "Gender is required!"
          //   }
          // }
          )} value={'male'} id='male' type="radio" name="gender" />  
          <label className='ms-2' htmlFor="male">Male</label>
        </div>

        <div className=" mb-1.5">
          <input {...register('gender')} value={'female'} id="female" type="radio" name="gender"  />
          <label className='ms-2' htmlFor="female">Female</label>

          {formState.errors.gender && formState.touchedFields.gender && <p className='text-red-700'> {formState.errors.gender.message} </p>}
        </div>

          {/* {successMessage && <p className='text-green-500 text-center w-full'>Success</p>} */}
          {errorMessage != null ? <p className='text-red-500 text-center w-full'>{errorMessage}</p> : null}

        <button type="submit" className=' w-full bg-[#0866FF]  cursor-pointer text-white p-2.5 rounded-xl hover:bg-[#045ae3] duration-500 my-2.5'> 
          {isLoading ? <BeatLoader color="#ffffff" /> : "Sign Up"}
        </button>

        
        <Link to='/login' className=' text-center w-1/2 mx-auto bg-green-500  cursor-pointer text-white p-2.5 rounded-xl hover:bg-green-700 duration-500 my-2.5'>
          Login into Account
        </Link>
        

      </form>
    </div>
    
    </>
  )
}
