import {
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "../firebase/firebase.int";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import Footer from "../../Footer/Footer";

const Login = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider(); // ... (Authentication functions remain the same) ... // ▶ GITHUB LOGIN

  const handleGithubSignIn = () => {
    signInWithPopup(auth, githubProvider)
      .then(() => {
        navigate("/dashboard");
      })
      .catch((err) => {
        setError(err.message);
      });
  }; // ▶ GOOGLE LOGIN

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, provider)
      .then(() => {
        navigate("/dashboard");
      })
      .catch((err) => {
        setError(err.message);
      });
  }; // ▶ EMAIL LOGIN

  const handleEmailLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
        if (!res.user.emailVerified) {
          setError("✉ Please verify your email before logging in.");
          return;
        }
        navigate("/dashboard");
      })
      .catch((err) => {
        setError(err.message);
      });
  }; // ▶ RESET PASSWORD

  const handleResetPassword = () => {
    const email = prompt("Enter your email for the reset link:");
    if (!email) return;

    sendPasswordResetEmail(auth, email)
      .then(() => alert("Password reset email sent! Please check your inbox."))
      .catch((err) => alert(`Error sending reset email: ${err.message}`));
  };

  return (
    <>
            <Navigation />      {/* Dark Mode Background */}     {" "}
      <div className="min-h-screen flex justify-center items-center bg-gray-900 py-16">
               {" "}
        {/* Form Card: Dark, heavily rounded, with a subtle glow shadow */}     
         {" "}
        <div className="w-full max-w-sm bg-gray-800 p-10 rounded-3xl shadow-2xl shadow-lime-900/40 border border-gray-700">
                   {" "}
          <h2 className="text-3xl font-extrabold mb-8 text-center text-white">
                        Secure Access          {" "}
          </h2>
                   {" "}
          {error && (
            <p className="text-red-500 text-center mb-4 font-medium">{error}</p>
          )}
                    {/* GOOGLE SIGN-IN */}         {" "}
          <button
            onClick={handleGoogleSignIn}
            className="
    w-full 
    py-3 
    mb-4 
    rounded-full 
    bg-white 
    text-gray-900
    font-semibold
    hover:bg-gray-100 
    active:scale-98
    transition-all
    flex 
    items-center 
    justify-center 
    gap-3
  "
          >
                        {/* Google Icon */}           {" "}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
                           {" "}
              <path
                fill="#EA4335"
                d="M12 10.2v3.6h5.1c-.2 1.2-.9 2.3-1.9 3.1l3 2.4c1.8-1.6 2.8-4 2.8-6.8 0-.6-.1-1.3-.2-1.9H12z"
              />
                           {" "}
              <path
                fill="#34A853"
                d="M12 20c2.6 0 4.7-.9 6.3-2.4l-3-2.4c-.8.6-1.9 1-3.3 1-2.5 0-4.6-1.7-5.4-4l-3.1 2.4C5.6 17.9 8.5 20 12 20z"
              />
                           {" "}
              <path
                fill="#4A90E2"
                d="M6.6 12c0-.7.1-1.4.3-2.1l-3.1-2.4C3 9 2.5 10.4 2.5 12s.5 3 1.3 4.5l3.1-2.4c-.2-.7-.3-1.4-.3-2.1z"
              />
                           {" "}
              <path
                fill="#FBBC05"
                d="M12 6.1c1.4 0 2.6.5 3.6 1.4l2.7-2.7C16.7 2.9 14.6 2 12 2 8.5 2 5.6 4.1 4.7 7.2l3.1 2.4c.8-2.3 2.9-3.5 5.2-3.5z"
              />
                         {" "}
            </svg>
                        Continue with Google          {" "}
          </button>
                    {/* GITHUB SIGN-IN */}         {" "}
          <button
            onClick={handleGithubSignIn}
            className="
    w-full
    flex items-center justify-center gap-3
    bg-gray-900 
    text-white 
    py-3 
    rounded-full
    border border-gray-700
    hover:bg-gray-700 
    active:scale-98
    transition-all
  "
          >
                       {" "}
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                           {" "}
              <path
                fillRule="evenodd"
                d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.387.6.113.82-.262.82-.582
      0-.287-.01-1.047-.016-2.054-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73
      1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.304.762-1.603-2.665-.303-5.466-1.332-5.466-5.93
      0-1.31.468-2.382 1.236-3.222-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.48 11.48 0 0 1 3.003-.404
      c1.018.005 2.045.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.912 
      1.235 3.222 0 4.61-2.807 5.624-5.48 5.92.43.37.814 1.102.814 2.222 
      0 1.604-.015 2.897-.015 3.293 0 .323.216.7.825.58C20.565 21.796 24 17.297 24 12 
      24 5.37 18.63 0 12 0Z"
              />
                         {" "}
            </svg>
                        Sign in with GitHub          {" "}
          </button>
                   {" "}
          <div className="text-center my-6 text-gray-500 font-bold">OR</div>   
                {/* EMAIL LOGIN FORM */}         {" "}
          <form onSubmit={handleEmailLogin} className="space-y-4">
                       {" "}
            {/* Input Fields: Dark background, light text, full-rounded */}
                       {" "}
            <input
              name="email"
              type="email"
              placeholder="Email"
              required
              className="w-full p-4 border border-gray-700 bg-gray-900 text-white rounded-xl placeholder-gray-500 focus:border-lime-400 focus:ring-1 focus:ring-lime-400"
            />
                       {" "}
            <input
              name="password"
              type="password"
              placeholder="Password"
              required
              className="w-full p-4 border border-gray-700 bg-gray-900 text-white rounded-xl placeholder-gray-500 focus:border-lime-400 focus:ring-1 focus:ring-lime-400"
            />
                        {/* Primary Button: Electric Green */}           {" "}
            <button
              type="submit"
              className="w-full py-4 bg-lime-400 text-gray-900 rounded-full font-extrabold text-lg hover:bg-lime-300 transition-colors shadow-lg shadow-lime-900/40"
            >
                            Sign In            {" "}
            </button>
                     {" "}
          </form>
                    {/* FORGOT PASSWORD */}         {" "}
          <p
            onClick={handleResetPassword}
            className="text-lime-400 mt-5 text-center cursor-pointer font-semibold hover:text-lime-300 transition-colors"
          >
                        Forgot Password?          {" "}
          </p>
                    {/* CREATE ACCOUNT */}         {" "}
          <p className="text-center mt-4 text-gray-400 text-sm">
                        New to the platform?            {" "}
            <Link
              to="/register"
              className="text-lime-400 font-bold hover:text-lime-300"
            >
                            Create Account            {" "}
            </Link>
                     {" "}
          </p>
                 {" "}
        </div>
             {" "}
      </div>
             <Footer />   {" "}
    </>
  );
};

export default Login;
