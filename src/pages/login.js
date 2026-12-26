import React, { useState } from "react";
// import "./App.css";

function LogIn() {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className={`auth-page ${isSignup ? "signup-mode" : ""}`}>

      <div className="auth-container">

        {/* LOGIN FORM */}
        <div className="form-container login-form-container">
          <form className="auth-form">

            <h1>Welcome Back</h1>

            <p className="form-subtitle">
              Login to your account
            </p>

            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
              />
            </div>

            <div className="form-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#forgot">
                Forgot password?
              </a>
            </div>

            <button className="primary-button">
              Login
            </button>

            <p className="mobile-switch">
              Don't have an account?
              <button
                type="button"
                onClick={() => setIsSignup(true)}
              >
                Sign Up
              </button>
            </p>

          </form>
        </div>


        {/* SIGNUP FORM */}
        <div className="form-container signup-form-container">
          <form className="auth-form">

            <h1>Create Account</h1>

            <p className="form-subtitle">
              Create your new account
            </p>

            <div className="input-group">
              <input
                type="text"
                placeholder="Full Name"
              />
            </div>

            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Confirm Password"
              />
            </div>

            <button className="primary-button">
              Sign Up
            </button>

            <p className="mobile-switch">
              Already have an account?
              <button
                type="button"
                onClick={() => setIsSignup(false)}
              >
                Login
              </button>
            </p>

          </form>
        </div>


        {/* BLUE SLIDING PANEL */}
        <div className="overlay-container">

          <div className="overlay">

            {/* LOGIN SIDE */}
            <div className="overlay-panel overlay-login">

              <h1>Welcome Back!</h1>

              <p>
                Already have an account?
                Login and continue your journey.
              </p>

              <button
                className="secondary-button"
                onClick={() => setIsSignup(false)}
              >
                Login
              </button>

            </div>


            {/* SIGNUP SIDE */}
            <div className="overlay-panel overlay-signup">

              <h1>Hello, Friend!</h1>

              <p>
                Don't have an account?
                Create one and get started today.
              </p>

              <button
                className="secondary-button"
                onClick={() => setIsSignup(true)}
              >
                Sign Up
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default LogIn;