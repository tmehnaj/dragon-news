import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../context/auth_context/AuthContext';

const Login = () => {
  const {signInUser,setUser} = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [error,setError] = useState('');

  const handleLogIn = (e)=>{
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    signInUser(email,password)
    .then(result=>{
      const user = result.user;
      // console.log(user)
      setUser(user);
      navigate(location?.state || '/');
    })
    .catch(err=>{
      // setLoader(false)
      setError(err.message);   
    })
    
  }
  
    return (
        <div className='flex justify-center items-center min-h-screen'>
               <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl ">
      <div className="card-body">
        <h2 className='text-primary text-2xl font-bold text-center'>LogIn Now</h2>
        <form onSubmit={handleLogIn}>
            <fieldset className="fieldset">
              {/* email field */}
          <label className="label">Email</label>
          <input type="email" className="input" name='email' placeholder="Email" required/>
            {/* password field */}
          <label className="label">Password</label>
          <input type="password" className="input" name='password' placeholder="Password" required/>
          <div><a className="link link-hover">Forgot password?</a></div>
          <p className='text-red-600 font-bold'>{ error ? error : ''}</p>
          <button type='submit' className="btn btn-neutral mt-4">Login</button>
        </fieldset>
        </form>
        <p className='font-semibold text-primary'>New to Our website ? Please <Link className='text-secondary' to="/auth/register">Register</Link></p>
      </div>
    </div>
        </div>
       
    );
};

export default Login;