import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../context/auth_context/AuthContext';

const Register = () => {
      const {createUser, setUser, updateUser} = useContext(AuthContext);
      const [nameError,setNameError] = useState('');
      const navigate = useNavigate();
      const handleRegister = (e)=>{
            e.preventDefault();
            const form = e.target;
            const name = form.name.value;
            if(name.length < 5){
                  setNameError('name must have more than five characters');
            }
            const email = form.email.value;
            const photo = form.photo.value;
            const password = form.password.value;
            createUser(email,password)
            .then(result=>{
                  const user = result.user;
                  updateUser({displayName: name, photoURL:photo})
                  .then(()=>{
                        setUser({...user,displayName: name, photoURL:photo});
                        navigate('/');
                  })
                  .catch(err=>{
                        alert(err.code,err.message);
                        setUser(user);
                  })
                  
            })
            .catch(err=>{
                  alert(err.code,err.message);
            })
      }

    return (
         <div className='flex justify-center items-center min-h-screen'>
               <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl ">
      <div className="card-body">
        <h2 className='text-primary text-2xl font-bold text-center'>Register Now</h2>
        <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
                {/* Name field */}
          <label className="label">Name</label>
          <input type="text" className="input" name='name' placeholder="Your Name" required/>
          { nameError ? <p className='text-red-600 font-bold'>{nameError}</p> : ''}
                {/* email field */}
          <label className="label">Photo URL</label>
          <input type="text" className="input" name='photo' placeholder="Photo URL" required/>
                {/* email field */}
          <label className="label">Email</label>
          <input type="email" className="input" name='email' placeholder="Email" required />
          {/* password field */}
          <label className="label">Password</label>
          <input type="password" className="input" name='password' placeholder="Password" required/>
          <label className="label pt-2">
    <input type="checkbox"  className="checkbox" />
    Terms & Conditions
  </label>
          <button type='submit' className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        </form>
        <p className='font-semibold text-primary'>Already have an account ? Please <Link className='text-secondary' to="/auth/login">LogIn</Link></p>
      </div>
    </div>
        </div>
    );
};

export default Register;