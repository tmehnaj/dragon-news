import React, { useContext } from 'react';
import { AuthContext } from '../context/auth_context/AuthContext';
import { Navigate, useLocation } from 'react-router';
import Loader from '../components/Loader';

const PrivateRoutes = ({children}) => {
    const {user,loader}=useContext(AuthContext);
       const location = useLocation();
    if(loader){
        return <Loader></Loader>;
    }
    if(user){
        return children;
    }
    return (
        <Navigate state={location.pathname} to="/auth/login"></Navigate>
    );
};

export default PrivateRoutes;