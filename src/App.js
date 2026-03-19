import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import LoadingBar from "react-top-loading-bar";
import LoginSignup from './Components/LoginSignup';
import ForgetPassword from './Components/ForgetPassword';
import { useState } from 'react';
import TogoState from './Context/TogoState';
import CreateAccount from './Components/MainComponents/CreateAccountComp/CreateAccount';
import EmailVerificationCode from './Components/MainComponents/EmailVerificationCode';
import CreatePage from './Components/CreatePage';
import Home from './Components/MainComponents/Home';
import { GoogleOAuthProvider } from '@react-oauth/google';
import UpdatePassword from './Components/MainComponents/CreateAccountComp/ForgetPassword/UpdatePassword';
import FullProfile from './Components/MainComponents/Profile/FullProfile';
function App() {
  const [progress, setprogress] = useState(0);
  return (
    <>
      <GoogleOAuthProvider clientId='51968119298-4acviogdm3b19c8ugvtd29gfodm3q59m.apps.googleusercontent.com'>
        <TogoState>
          <LoadingBar
            color="#f11946"
            progress={progress}
            onLoaderFinished={() => setprogress(0)}
          />
          <Router>
            <Routes>
              <Route exact path="/" element={<LoginSignup setprogress={setprogress} />} />
              <Route exact path="/forgot-password" element={<ForgetPassword setprogress={setprogress} />} />
              <Route exact path="/create-account" element={<CreateAccount setprogress={setprogress} />} />
              <Route exact path="/craete-page" element={<CreatePage />} />
              <Route exact path='/EmailVerificationCode' element={<EmailVerificationCode setprogress={setprogress} />} />
              <Route exact path="/home" element={<Home setprogress={setprogress} />} />
              <Route exact path='/updatePassword' element={<UpdatePassword setprogress={setprogress} />} />
              <Route exact path='/full-profile' element={<FullProfile />} />
            </Routes>
          </Router>
          <ToastContainer
            position="bottom-left"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </TogoState>
      </GoogleOAuthProvider>
    </>
  );
}

export default App;
