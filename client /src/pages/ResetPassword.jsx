import React, { useState, useRef, useContext } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/AppContext';
import axios from 'axios';

const ResetPassword = () => {
  const {backendUrl} = useContext(AppContent)
  axios.defaults.withCredentials = true;

  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isEmailSent , setIsEmailsent] = useState('');
  const [otp , setOtp] = useState(0);
  const [isOtpSubmited , setIsOtpSubmited] = useState('false');
  const inputRefs = React.useRef([]); 

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };


  const onSubmitEmail = async ()=>{
    e.preventDefault();
    try{
      const {data} = await axios.post(backendUrl + '/api/auth/send-reset-otp' , {email})
      data.success ? toast.successs(data.message) : toast.error( )
      data.success && setIsEmailsent(true)
    }catch(error){
      toast.error(error.message)
    }
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">
      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt="Logo"
        className="absolute left-5 top-5 w-24 sm:w-28 cursor-pointer"
      />

      {/* Email Form */}

      {!isEmailSent && 
      <form onSubmit={onSubmitEmail} className="bg-slate-900 w-full max-w-sm sm:w-96 p-6 sm:p-8 rounded-lg shadow-md text-sm mb-6">
        <h1 className="text-white text-2xl font-semibold text-center mb-4">Reset Password</h1>
        <p className="text-center text-indigo-300 mb-6">
          Enter your registered email address.
        </p>
        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
          <img src={assets.mail_icon} alt="" className='w-3 h-3'/>
          <input
            type="email"
            placeholder='Email id'
            className='bg-transparent outline-none text-white w-full sm:w-80 px-4 py-1'
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>

        <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full mt-3'>
          Submit
        </button>
      </form>
}
      {/* OTP Form */}

      {!isOtpSubmited && isEmailSent && 
      <form className="bg-slate-900 w-full max-w-sm sm:w-96 p-6 sm:p-8 rounded-lg shadow-md text-sm">
        <h1 className="text-white text-2xl font-semibold text-center mb-4">Reset Password OTP</h1>
        <p className="text-center text-indigo-300 mb-6">
          Enter the 6-digit code sent to your email.
        </p>

        <div
          className="flex justify-between gap-2 sm:gap-3 mb-8"
          onPaste={handlePaste}
        >
          {Array(6).fill(0).map((_, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              required
              className="w-10 h-10 sm:w-12 sm:h-12 bg-[#333A5C] text-white text-center text-xl rounded-md"
              ref={(el) => (inputRefs.current[index] = el)}
              onInput={(e) => handleInput(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>

        <button
          type="submit"
          className="w-full py-2.5 sm:py-3 text-white rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-sm sm:text-base font-medium hover:opacity-90 transition"
        >
           Submit
        </button>
      </form>
}
      {/* Enter new password  */}

      {isOtpSubmited && isEmailSent  && 
      <form className="bg-slate-900 w-full max-w-sm sm:w-96 p-6 sm:p-8 rounded-lg shadow-md text-sm mb-6">
        <h1 className="text-white text-2xl font-semibold text-center mb-4">New Password</h1>
        <p className="text-center text-indigo-300 mb-6">
          Enter the new password below.
        </p>
        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
          <img src={assets.lock_icon} alt="" className='w-3 h-3'/>
          <input
            type="password"
            placeholder='Password'
            className='bg-transparent outline-none text-white w-full sm:w-80 px-4 py-1'
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            required
          />
        </div>

        <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full mt-3'>
          Submit
        </button>
      </form>
}
    </div>
  );
};

export default ResetPassword;
