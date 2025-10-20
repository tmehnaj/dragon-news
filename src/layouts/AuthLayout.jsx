import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className='bg-base-200'>
           <header className='container mx-auto py-3'>
             <Navbar></Navbar>
           </header>
           <main className='container mx-auto my-3 '>
            <Outlet></Outlet>
           </main>
        </div>
    );
};

export default AuthLayout;