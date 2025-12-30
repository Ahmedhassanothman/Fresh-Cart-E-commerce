import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRouting({children}) {
  const token = localStorage.getItem("token");
  
  if(token){
    return <>{children}</>
  }
  else {
    return <Navigate to="/Login" replace />
  }
}
