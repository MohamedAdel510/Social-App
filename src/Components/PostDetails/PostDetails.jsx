import React, { useContext } from "react";
import PostDetailsStyle from "./PostDetails.module.css";
import PostCard from "../PostCard/PostCard";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import Loader from "../Loader/Loader";
import Navbar from "../Navbar/Navbar";
import { authContext } from "../../contexts/AuthContext";

export default function PostDetails() {
  const { id } = useParams();

  const {Token} = useContext(authContext)

  // console.log("id:", id);

  function getSinglePost() {
    return axios.get(`https://linked-posts.routemisr.com/posts/${id}`, {
      headers: {
        token: localStorage.getItem("tkn"),
      },
    });
  }

  const {data, isError, isLoading, isFetching} = useQuery({
    queryKey: ["getSinglePost", id],
    queryFn: getSinglePost,
  });

  if(isLoading){
    return <Loader/>
  }

  if(isError){
    return <h1 className='text-5xl'> {error.message} </h1>
  }


  return (
    <>
    <Navbar/>
    <div className="mt-16  sm:w-[500px]  md:w-1/2  lg:1/2 xl:w-2/5 mx-auto  py-14 px-2.5 flex flex-col gap-4">
      
      <PostCard post={data.data.post} isInPostDetails = {true}/>

    </div>
    </>
  );
}
