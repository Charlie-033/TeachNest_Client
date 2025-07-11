import React from 'react';
import Navbar from '../Components/Shared/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Shared/Footer';

const RootLayout = () => {
    return (
        <div className='min-h-screen flex flex-col'>
            <Navbar/>
            <div className='flex-grow'><Outlet/></div>
            <Footer/>
        </div>
    );
};

export default RootLayout;