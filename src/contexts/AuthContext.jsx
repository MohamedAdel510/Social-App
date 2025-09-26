import React, { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const authContext = createContext();


export default function AuthContextProvider({ children }) {
  
  const [Token, setToken] = useState(function() {
    return localStorage.getItem("tkn");
  });

  const [userId, setuserId] = useState(function(){
    if(localStorage.getItem("tkn")){
      return jwtDecode(localStorage.getItem("tkn")).user
    }
  });

  function insertUserToken(value) {
    setToken(value);
  }
  function clearUserToken() {
    setToken(null);
  }

  useEffect(() => {
    
    if(Token){
      setuserId(jwtDecode(Token).user);
    }
   
}, []);

  return (
    <authContext.Provider
      value={{
        insertUserToken,
        clearUserToken,
        Token,
        // userId
      }}
    >
      {children}
    </authContext.Provider>
  );
}
