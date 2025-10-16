import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../firebase/firebase.init';

const googleProvider = new GoogleAuthProvider();
const gitHubProvider = new GithubAuthProvider();
gitHubProvider.addScope('user:email')

const Login = () => {
    const [user, setUser] = useState(null)

    const handleGoogleSignIn = () => {
        // console.log('google button Clicked')
        signInWithPopup(auth, googleProvider)
            .then(result => {
                console.log(result.user);
                setUser(result.user);
            })
            .catch(error => {
                console.log(error)
            })

    }
    const handleGithubSignIn = () => {
        signInWithPopup(auth, gitHubProvider)
            .then(result => {
                console.log(result.user);
                setUser(result.user)
            })
            .catch(error => {
                console.log(error)
            })
    }
    const handleSignOut = () => {
        signOut(auth)
            .then(() => {
                console.log('sign out done')
                setUser(null)
            })
            .catch(error => {
                console.log(error)
            })
    }
    return (
        <div>
            <h2>Please Login</h2>
            {/* <button onClick={handleGoogleSignIn}>Sign In With Google</button>
            <button onClick={handleSignOut}>Sign out</button> */}
            {
                user ? <button onClick={handleSignOut}>Sign out</button> :
                    <>
                        <button onClick={handleGoogleSignIn}>Sign In With Google</button>
                        <button onClick={handleGithubSignIn}>Sign in With Github</button>
                    </>
            }
            {user && <div>
                <h2>{user?.displayName}</h2>
                <h3>Email: {user.email}</h3>
                <img src={user.photoURL} alt="" />
            </div>}

        </div>
    );
};

export default Login;