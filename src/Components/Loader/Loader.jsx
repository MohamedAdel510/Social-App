import React from 'react'
import LoaderStyle from './Loader.module.css'
import { SkewLoader } from "react-spinners";

export default function Loader() {
  return (
    <div className='absolute  inset-0 flex justify-center items-center'>
      <SkewLoader color="#0866ff" />
    </div>
  )
}
