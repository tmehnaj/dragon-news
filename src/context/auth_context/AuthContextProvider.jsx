import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase/firebase.config'


const AuthContextProvider = ({ children }) => {
   const [user,setUser] = useState(null);
   const [loader,setLoader] = useState(true);


   //to create new user
   const createUser = (email,password)=>{
     setLoader(true);
    return createUserWithEmailAndPassword(auth,email,password);
   }
//to sign in
  const signInUser = (email,password)=>{
    setLoader(true);
    return signInWithEmailAndPassword(auth,email,password);
  }
  //update user profile
  const updateUser = (userData)=>{
    return updateProfile(auth.currentUser,userData);
  }
   //logout
  const signOutUser = ()=>{
    return signOut(auth);
  }
  
//to observe user state
useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
       if(currentUser){
         setUser(currentUser);   
       }else{
        setUser(null)
       }
       setLoader(false);
    })
    return ()=>{
        unsubscribe();
    }
},[])

 
   const authData = {
    user,
    loader,
    setLoader,
    setUser,
    createUser,
    signInUser,
    signOutUser,
    updateUser,
   }

    return (
        <AuthContext value={authData}>
          {children}
        </AuthContext>
    );
};

export default AuthContextProvider;