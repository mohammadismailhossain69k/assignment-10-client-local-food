import React from 'react';
import Navbar from '../component/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../component/Footer';

const MainLayout = () => {
    return (
        <div>
            <Navbar/>
            <div className='min-h-[calc(100vh-335px)] py-6 bg-linear-to-r from-pink-500 via-red-500 to-yellow-500  mx-auto'>
            <Outlet/>

            </div>
            <Footer/>
        </div>
    );
};

export default MainLayout;