import React, { useContext } from "react";
import CommentStyle from "./Comment.module.css";
import userImage from "../../images/user.png";
import { Link } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";
import { HiDotsHorizontal } from "react-icons/hi";
import { authContext } from "../../contexts/AuthContext";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";


export default function Comment({ comment, postId, postUserID }) {
  const { content, commentCreator } = comment;

  const { userId, Token } = useContext(authContext);


  const queryClient =  useQueryClient();
 
  function deleteComment(){
    return axios.delete(`https://linked-posts.routemisr.com/comments/${comment._id}`, {
      headers: {
        token: Token
      }
    });
  }

  const { mutate } = useMutation({
    mutationFn: deleteComment,

    onSuccess: function(){
      queryClient.invalidateQueries(["getSinglePost", postId]);
      toast('Comment Deleted Successfully', {
        position: 'top-right'
      })
    }
  
  })
  
  

  return (
    <div>
      <div className="flex gap-2 mt-2">
        <img
          onError={(e) => {
            e.target.src = userImage;
          }}
          src={commentCreator.photo}
          alt="User Image "
          className="w-10 h-10 rounded-full "
        />
        <div className="content bg-[#F0F2F5] p-2 rounded-2xl ">
          <h5 className="font-bold text-xs">{commentCreator.name}</h5>
          <p>{content}</p>
        </div>
        {postUserID === userId && (
          <Dropdown
            className="p-0"
            arrowIcon={false}
            label={
              <HiDotsHorizontal
                className="hover:bg-[#F2F4F7] cursor-pointer text-[#66696D] p-1 rounded-full "
                size={30}
              />
            }
            dismissOnClick
          >
            <DropdownItem onClick={mutate} className="justify-center p-2.5">Delete</DropdownItem>
            <DropdownItem className="justify-center p-2.5">Update</DropdownItem>
          </Dropdown>
        )}
      </div >
    </div>

    
  );
}
