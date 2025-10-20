import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 p-3 bg-base-200'>
            <p className='bg-secondary text-base-100 px-3 py-1 whitespace-nowrap font-medium'>Latest News</p>
            {/* <Marquee className='flex gap-x-5' pauseOnHover={true} speed={60}>
                <p className='font-bold text-accent'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, voluptatem?</p>
                <p className='font-bold text-accent'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, voluptatem?</p>
                <p className='font-bold text-accent'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, voluptatem?</p>
            </Marquee> */}
            
                <p className='font-bold text-accent'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, voluptatem?</p>
              
        </div>
    );
};

export default LatestNews;