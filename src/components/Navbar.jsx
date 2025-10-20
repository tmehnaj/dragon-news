import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import userImg from '../assets/user.png'
import { AuthContext } from '../context/auth_context/AuthContext';


const Navbar = () => {
    const {user,signOutUser} = useContext(AuthContext);

    const handleLogOut = ()=>{
        signOutUser()
        .then()
        .catch(error => {
                // console.log(error)
            })
    }
    return (
        <div className='flex items-center justify-between'>
            <div>{user && user.email}</div>
            <div className='text-accent flex gap-3'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/career">Career</NavLink>
            </div>
            <div className='flex gap-4'>
                <figure>
                    <img src={userImg} alt="user image" />
                </figure>
                { user ? <button onClick={handleLogOut} className='btn btn-primary'>Log Out</button> : <Link to="/auth/login" className='btn btn-primary'>LogIn</Link>}
            </div>
        </div>
    );
};

export default Navbar;