import { createContext, useContext, useEffect, useState } from "react";
import { auth, googleProvider } from "../firebase";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);

  // ✅ keep user logged in after refresh
  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  },[]);


  // ✅ email login
  const loginWithEmail = (email,password)=>{
    return signInWithEmailAndPassword(auth,email,password);
  };


  // ✅ register with name + email + password
  const registerWithEmail = async(name,email,password)=>{
    const result = await createUserWithEmailAndPassword(auth,email,password);

    // save display name
    if(name){
      await updateProfile(result.user,{
        displayName:name
      });
    }

    return result;
  };


  // ✅ google login
  const loginWithGoogle = ()=>{
    return signInWithPopup(auth,googleProvider);
  };


  const value={
    user,
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle
  };


  return(
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}


export const useAuth = ()=>useContext(AuthContext);
