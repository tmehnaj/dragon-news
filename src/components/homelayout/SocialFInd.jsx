import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const SocialFInd = () => {
    return (
        <div>
            <h3 className="font-bold text-lg mb-4 text-primary">Find Us</h3>
            <div>
                {/* facebook */}
                <button className="btn justify-start w-full hover:bg-base-200 bg-white text-accent font-medium border-base-300 py-5 pl-5 border-b-0">
                    <FaFacebook className='w-6 h-6 text-blue-900 bg-base-200 p-1 rounded-full' /> Facebook
                </button>
                {/* Twitter */}
                <button className="btn justify-start w-full hover:bg-base-200 bg-white text-accent font-medium border-base-300 py-5 pl-5 border-b-0">
                   <FaTwitter className='w-6 h-6 text-blue-500 bg-base-200 p-1 rounded-full' /> Twitter
                </button>
                {/* Instagram */}
                <button className="btn justify-start w-full hover:bg-base-200 bg-white text-accent font-medium border-base-300 py-5 pl-5">
                    <FaInstagram className='w-6 h-6 text-secondary bg-base-200 p-1 rounded-full'/> Instagram</button>
            </div>
        </div>
    );
};

export default SocialFInd;