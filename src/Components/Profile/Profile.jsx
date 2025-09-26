import React, { useContext } from 'react'
import Navbar from '../Navbar/Navbar'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { authContext } from '../../contexts/AuthContext'
import Loader from '../Loader/Loader'
import PostCard from '../PostCard/PostCard'

export default function Profile() {

  const { Token, userId} = useContext(authContext);


  function getUserPosts(){
    return axios.get(`https://linked-posts.routemisr.com/users/${userId}/posts`, {
      headers: {
        token: Token
      }
    })
  }

  const { data, error, isLoading, isFetching } = useQuery({
    queryKey: ['getUserPosts', userId],
    queryFn: getUserPosts,
    
  })

  const userPosts = data?.data.posts;
  


  return (
    <>
    <Navbar/>
        <div className="mt-16  sm:w-[500px]  md:w-1/2  lg:1/2 xl:w-2/5 mx-auto  py-14 px-2.5 flex flex-col gap-4">

          {
            userPosts ? userPosts.map((post) =>  <PostCard key={post._id} post={post} />  )  : <Loader/>
          }

  
        </div>
    </>
  )
}
