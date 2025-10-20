import React from 'react';
import SocialLogin from './SocialLogin';
import SocialFInd from './SocialFInd';
import QZone from './QZone';

const RightAside = () => {
    return (
        <div className='space-y-7'>
            <SocialLogin></SocialLogin>
            <SocialFInd></SocialFInd>
            <QZone></QZone>
        </div>
    );
};

export default RightAside;