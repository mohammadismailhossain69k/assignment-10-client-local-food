import React from 'react';
import erroImg from '../../assets/errorimg.webp'
import { Link } from 'react-router';
import { IoMdArrowRoundBack } from 'react-icons/io';
const ErrorPage = () => {
    return (
       <div className='flex justify-center items-center h-screen'>
         <div>
            <h1 className='text-3xl font-semibold text-center text-red-500 mb-2'>Page Not Pound 😂😂</h1>
            <img src={erroImg} alt=""  className='w-150'/>

            <Link className='btn h-15 btn-primary text-center w-full  mt-2 ' to='/'> <span><IoMdArrowRoundBack/></span>Back Home</Link>
        </div>
       </div>
    );
};

export default ErrorPage;