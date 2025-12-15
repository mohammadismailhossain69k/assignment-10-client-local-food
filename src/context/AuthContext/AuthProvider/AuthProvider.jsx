import React, { useEffect, useState } from 'react';
import { AuthContext } from '../AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged,  signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from '../../../Firebase/Fairbase.config';
import Loading from '../../../Loading/Loading';
const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null)
  const [loading , setLoading] = useState(true)
  const googleProvider = new GoogleAuthProvider();

    // stpe:1create user email and passowrd
    const createUserWithEmailAndPasswordFunc =(email, password)=>{
      return createUserWithEmailAndPassword(auth, email , password)
    }
    //sigin 
    const signInWithEmailAndPasswordFunc = (email , password)=>{
      return signInWithEmailAndPassword(auth, email, password)
    }

    //signOut work 
    const signOutFunc = ()=> {
      setLoading(true)
     return signOut(auth)
    }

    //updata profile 

     const updateProfileFunc = (displayName, photoURL) => {
    return updateProfile(auth.currentUser, {
      displayName,
      photoURL,
    });
  };

  //handle google signin 
   const signInWithGoogleFunc = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };
    //continue with google
    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
            // console.log(currentUser)
        })
        return () => {
            unSubscribe();
        }
    }, [])

    //loading set
    if(loading){
      return <Loading/>
    }
    const authInfo ={
        createUserWithEmailAndPasswordFunc,
        signInWithEmailAndPasswordFunc,
        user, 
        setUser,
        updateProfileFunc,
        signOutFunc,
        signInWithGoogleFunc,
        loading, 
        setLoading
        // if(loading) {return <loadin>}
    }
   
  //amra kon data ta Global ei share kothe chai seta value hisabe AuthContext a patate parbo
  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;