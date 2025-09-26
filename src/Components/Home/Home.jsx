import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import PostCard from "./../PostCard/PostCard";
import axios from "axios";
import Loader from "../Loader/Loader";
import { useQuery } from "@tanstack/react-query";
import CreatePost from "../CreatePost/CreatePost";
import { authContext } from "../../contexts/AuthContext";

export default function Home() {
  // const [allPosts, setAllPosts] = useState(null);

  // function getAllPosts(){
  //   axios.get(`https://linked-posts.routemisr.com/posts?limit=20`, {
  //     headers:{
  //       token: localStorage.getItem('tkn')
  //     }
  //   })
  //   .then( function(response) {
  //       console.log(response.data.posts);
  //       setAllPosts(response.data.posts);

  //   } )
  //   .catch( function(response) {
  //       console.log(response);
  //   } )
  // }

  // useEffect(() => {

  //   getAllPosts();

  // }, [])

  const { Token } = useContext(authContext)

  function getAllPosts() {
    return axios.get(`https://linked-posts.routemisr.com/posts?limit=20`, {
      headers: {
        token: Token
      },
    });
  }

    

  const { data, error, isError, isLoading, isFetching } = useQuery({
    queryKey: ["getPosts"],
    queryFn: getAllPosts,
    // refetchInterval: 1000,
    // refetchOnMount: false
    // retry: 1
    // retryDelay: 1000
    // staleTime: 5000
    // gcTime: 5000
  });

  // console.log("date", data?.data.posts);
  // console.log("isLoading", isLoading);
  // console.log("isError", isError);
  // console.log("isFetching", isFetching);
  // console.log("error", error);

  

  const posts = data?.data.posts.reverse();
 

  if (isLoading) {
    return <Loader />;
  }
  if (isError) {
    return <h1 className="text-5xl"> {error.message} </h1>;
  }

  return (
    <>
      <Navbar />
      <div className="mt-16  sm:w-[500px]  md:w-1/2  lg:1/2 xl:w-2/5 mx-auto  py-14 px-2.5 flex flex-col gap-4">
        
        <CreatePost/>

        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
