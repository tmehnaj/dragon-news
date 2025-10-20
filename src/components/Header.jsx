import React from 'react';
import logoImg from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex flex-col items-center justify-center gap-2 py-5'>
            <figure>
                <img src={logoImg} alt="website name in logo" />
            </figure>
            <p className='text-accent'>Journalism Without Fear or Favour</p>
            <p className='text-accent font-semibold'>
                {format(new Date(), "EEEE, 	LLLL dd, yyyy")}
            </p>
        </div>
    );
};

export default Header;