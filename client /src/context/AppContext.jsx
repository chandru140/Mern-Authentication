import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from 'react-toastify';

export const AppContent = createContext();

export const AppContextProvider = (props) => {
  axios.defaults.withCredentials = true;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(false);
  const [loading, setLoading] = useState(true);

  const getAuthState = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/auth/is-auth`);
      console.log("getAuthState - is-auth response:", data);
      if (data.success) {
        setIsLoggedin(true);
        getUserData();
      } else {
        console.log("User not authenticated.");
        setIsLoggedin(false);
      }
    } catch (error) {
      console.error("getAuthState error:", "error.response?.data || error.message");
      setIsLoggedin(false); 
    }
  };

  const getUserData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/data`);
      console.log("getUserData - response:", data);
  
      if (data?.success) {
        setUserData(data.userData);
      } else {
        console.warn("Failed to fetch userData:", data);
        toast.error(data?.message || 'Failed to load user data');
      }
    } catch (error) {
      console.error("getUserData - error:", error);
      toast.error(error?.response?.data?.message || error.message || 'Something went wrong');
    }
  };
  
  
  useEffect(() => {
    getAuthState().finally(() => setLoading(false));
  }, []);

  const value = {
    backendUrl,
    isLoggedin, setIsLoggedin,
    userData, setUserData,
    getUserData,
    loading
  };

  return (
    <AppContent.Provider value={value}>
      {props.children}
    </AppContent.Provider>
  );
};
