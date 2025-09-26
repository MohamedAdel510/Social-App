import React, { useState, useRef } from "react";
import CreatePostStyle from "./CreatePost.module.css";
import userImage from "../../images/user.png";
import { FaImage } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { PulseLoader } from "react-spinners";
  import {toast } from 'react-toastify';

export default function CreatePost() { 
  const [IsModalOpen, setIsModalOpen] = useState(false);
  const [ImagePreview, setImagePreview] = useState(null);
  
  const fileInputeElement = useRef(null);
  const captionInput = useRef(null);

  const queryClient = useQueryClient();

  const {mutate, isPending, isError} = useMutation({
    mutationFn: handleCreatPost,
    onSuccess: function(response){
        queryClient.invalidateQueries(['getPosts']);
        handleCloseModal();
        toast('Post Craeted Successfuly', {
          position: "top-right",
        });
    },
    onError: function(error){

    }
  })

  let isImagePreview = !!ImagePreview;

  function handleOpenModal(){

    setIsModalOpen(true);
   
  }
  function handleCloseModal(){
    setIsModalOpen(false);
    setImagePreview(null);
    // Clear Input Value
    captionInput.current.value = "";
    
  }

  function handleChangingImage(e){
      // console.log(e.target.files['0']);
      const url = URL.createObjectURL(e.target.files['0']);
      setImagePreview(url);
  }

  function handleClearImagePreview(){
    setImagePreview(null);
    // clear File Input Value
    // console.log(fileInputeElement.current.value);
    fileInputeElement.current.value = "";
  }

  function handleCreatPost(){

    const formData = new FormData();

    if(captionInput.current.value){
      formData.append('body', captionInput.current.value);
    }
    if(fileInputeElement.current.files['0']){
      formData.append('image', fileInputeElement.current.files['0']);
    }
    
    return axios.post(`https://linked-posts.routemisr.com/posts`, formData, {
      headers: {
        token: localStorage.getItem('tkn')
      }
    }) ; 
  }

  return (
    <div>
      <div className="p-3 bg-white rounded-lg shadow-lg flex flex-col gap-2">
        <div className="" onClick={handleOpenModal}>
          <input
          ref={captionInput}
            type="text"
            className="border-0 bg-[#F0F2F5] w-full rounded-full p-2.5"
            placeholder="What's on your mind? "
          />
        </div>

        {IsModalOpen &&  <div className="">
          
          {isImagePreview && <div className="imagePreview relative p-2 bg-[#F2F4F7] rounded-lg">
            <img
              src={ImagePreview}
              alt="post media"
              className="w-full rounded-lg "
            />
            <div onClick={handleClearImagePreview} className="cursor-pointer absolute top-3 right-3 bg-[#F2F4F7] p-1.5 text-lg rounded-full">
              <IoClose />
            </div>
          </div>}
          

          <div className="flex justify-between mt-5">
            <label
              
              className="flex items-center gap-2 cursor-pointer"
            >
              <input type="file" ref={fileInputeElement}  className="hidden" onChange={handleChangingImage} />
              <FaImage /> <span>Upload</span>
            </label>

            <div className="">
              <button disabled = {isPending} onClick={handleCloseModal} className="cursor-pointer rounded-lg bg-[#F0F2F5] mx-2.5 p-2.5 hover:bg-[#dee0e4]">
                Cancele
              </button>
              <button disabled = {isPending} onClick={mutate} className="cursor-pointer rounded-lg bg-[#075ce5] text-white p-2.5 hover:bg-[#2373f4]">
                {isPending? <PulseLoader   color="white" size={5} /> : "Post"}
              </button>
            </div>
          </div>



        </div>}
      </div>
    </div>
  );
}
