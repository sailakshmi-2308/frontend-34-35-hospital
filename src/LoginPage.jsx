import React from 'react'

export default function LoginPage() {

    function handleLogin(){
                localStorage.setItem("token",true);
                alert("login success")
    }
  return (
    <div>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}
