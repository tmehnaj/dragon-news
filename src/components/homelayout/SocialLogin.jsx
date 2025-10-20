import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
    return (
        <div>
            <h3 className="font-bold text-lg mb-4 text-primary">LogIn With</h3>
            <div className='space-y-2'>
                {/* google */}
                <button className="btn w-full hover:bg-base-200 bg-white text-blue-600 border-blue-600">
                  <FcGoogle className='w-6 h-6'/>  Login with Google
                </button>
                {/* GitHub */}
                 <button className="btn w-full hover:bg-base-200 bg-white text-primary border-base-300">
                  <FaGithub className='w-6 h-6'/> Login with GitHub
                </button>
            </div>
        </div>
    );
};

export default SocialLogin;