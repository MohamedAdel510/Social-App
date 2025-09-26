import React, { useContext, useState } from "react";
import PostCardStyle from "./PostCard.module.css";
import userImage from "../../images/user.png";
import { HiDotsHorizontal } from "react-icons/hi";
import { HiMiniXMark } from "react-icons/hi2";
import { IoMdHeart, IoMdShareAlt } from "react-icons/io";
import { BiSolidLike, BiLike } from "react-icons/bi";
import { AiOutlineComment } from "react-icons/ai";
import Comment from "../Comment/Comment";
import { Link } from "react-router-dom";
import { IoSend } from "react-icons/io5";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PulseLoader   } from "react-spinners"
import { useForm } from "react-hook-form";
import { Dropdown, DropdownItem } from "flowbite-react";
import { authContext } from "../../contexts/AuthContext";
import { toast } from "react-toastify";

export default function PostCard({ post, isInPostDetails = false }) {
  const [commentInputValue, setCommentInputValue] = useState("");
  const [validComment, setValidComment] = useState(false);

  const { body, createdAt, image, user, comments, _id } = post;

  const postHasImage = !!image; // drived state
  const ReversedComment = structuredClone(comments).reverse();
  const firstComment = ReversedComment?.[0];

  const {handleSubmitm, register} = useForm();

  const queryClient =  useQueryClient();

  const {userId, Token} = useContext(authContext)
  

  // function handleAddComment() {
  //   const sendData = {
  //     content: commentInputValue,
  //     post: _id,
  //   };

  //   axios.post(`https://linked-posts.routemisr.com/comments`, sendData, {
  //     headers: {
  //       token: localStorage.getItem('tkn')
  //     }
  //   })
  //   .then( function ( response ){
  //       console.log(response.data.comments);
        
        
  //   } )
  //   .catch( function ( response ){
  //       console.log(response.message);
        
  //   } )
  // }

  function handelAddComment(){
    const sendDate = {
      content: commentInputValue,
      post: _id
    }
    return axios.post(`https://linked-posts.routemisr.com/comments`, sendDate, {
      headers: {
        token: Token 
      }
    });
  }

  function deletePost(){
      return axios.delete(`https://linked-posts.routemisr.com/posts/${post._id}`, {
        headers: {
          token: Token
        }
      })
  }

  const {mutate: handleDeletePost , isPending: pendingDeletePost} = useMutation({
      mutationFn: deletePost,

      onSuccess: function (response){
          queryClient.invalidateQueries(["getPosts"]);
          toast('Post deleted successfully' ,{
            position: 'top-right'
          })
      },
      onError: function (error){

      }
  });

  const {mutate, isPending} = useMutation({
    mutationFn: handelAddComment,
    onSuccess: function(resp){
      queryClient.invalidateQueries(["getSinglePost", _id]);
    },
    onError: function(error){
        // console.log(error);
        setValidComment(true);
        setTimeout( () => {
            setValidComment(false);
        }, 2000);
    },
    onSettled: function(){
      setCommentInputValue("");
    }
  });
  
 

  return (
    <div className="bg-white flex flex-col gap-2 rounded-lg p-2.5 shadow-lg overflow-hidden">
      <div className="post-header flex justify-between">
        <div className="left flex gap-1.5">
          <img
            src={user.photo}
            className="w-10 h-10  rounded-full"
            alt="user Image"
          />
          <div className="">
            <h5 className="text-[14px] font-bold">{user.name}</h5>
            <p className="text-[12px]">{createdAt}</p>
          </div>
        </div>
        <div className="right flex gap-2.5">
          
         {/* rendering Delete option */}

        <HiMiniXMark className="hover:bg-[#F2F4F7] cursor-pointer text-[#66696D] p-1 rounded-full " size={30}/>

        {userId === post.user._id && <Dropdown   className="p-0" arrowIcon = {false}  label={<HiDotsHorizontal className="hover:bg-[#F2F4F7] cursor-pointer text-[#66696D] p-1 rounded-full " size={30} />} dismissOnClick>
          <DropdownItem onClick={ handleDeletePost } className="justify-center p-2.5">Delete</DropdownItem>
          <DropdownItem  className="justify-center p-2.5">Update</DropdownItem>
        </Dropdown>}

          
        </div>
      </div>

      <div className="post-body flex flex-col gap-2">
        <p>{body}</p>
        {postHasImage && <img src={image} alt="" className="w-full" />}
      </div>

      <div className="post-footer">
        <div className="top  flex items-center justify-between py-1">
          <div className="left flex items-center gap">
            <BiSolidLike className="bg-[#137DFF] text-white w-5 h-5 rounded-full p-1 " />
            <IoMdHeart className="bg-[#FC4B51] text-white w-5 h-5 rounded-full p-1" />
          </div>
          <div className="right flex items-center text-lg text-[#606366]">
            <span>{comments.length}</span>
            <AiOutlineComment />
            <IoMdShareAlt />
          </div>
        </div>
        <div className="bottom border-y  py-1 flex">
          <div className=" flex items-center  gap-2 hover:bg-[#F2F2F2] rounded-xs w-1/3 text-center text-lg justify-center">
            <BiLike className=" text-[#606366]" />
            <h6 className="text-[#606366]">Like</h6>
          </div>
          <div className=" flex items-center  gap-2 hover:bg-[#F2F2F2] rounded-xs w-1/3 text-center text-lg justify-center">
            <AiOutlineComment className=" text-[#606366]" />
            <h6 className="text-[#606366]">Comment</h6>
          </div>
          <div className=" flex items-center  gap-2 hover:bg-[#F2F2F2] rounded-xs w-1/3 text-center text-lg justify-center">
            <IoMdShareAlt className=" text-[#606366]" />
            <h6 className="text-[#606366]">Share</h6>
          </div>
        </div>
      </div>

      <div className="add-comment flex gap-3 my-1">
        <input
          value={commentInputValue}
          onChange={(e) => {
            setCommentInputValue(e.target.value);
          }}
          type="text"
          className="border-0 w-full bg-[#F2F4F7] rounded-xl "
          placeholder="add your comment..."
        />
        <button
          disabled = {isPending}
          onClick={ mutate }
          className="bg-[#2f79ef] text-white p-3 rounded-xl cursor-pointer hover:bg-[#005ef4] w-10 h-10 flex justify-center items-center"
        >
          
          { isPending ? <PulseLoader   color="white" size={5} />  : <IoSend />  }
        </button>

      </div>
        { validComment && <p className="text-red-600">length must be less than or equal to 30 characters</p>}

      {comments.length != 0 && !isInPostDetails && (
        <Link
          to={`/postDetails/${_id}`}
          className="cursor-pointer text-[#66696D] font-bold"
        >
          View more comments
        </Link>
      )}

      {firstComment && !isInPostDetails && (
        <div className="firstComment">
          <Comment key={firstComment._id} comment={firstComment} postUserID = {post.user._id} />
        </div>
      )}

      {isInPostDetails &&
        ReversedComment.map((comment) => <Comment key={comment._id} comment={comment} postId = {post._id} postUserID = {post.user._id} />)}
    </div>
  );
}
