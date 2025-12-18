import React, { useState } from 'react'
import { API_URL } from '../../data/ApiPath';

const RegisterForm = ({showLoginHandler}) => {

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const responce = await fetch(`${API_URL}/vendor/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
      })

      const data = responce.json()

      if (responce.ok) {
        console.log(data);
        setUsername('')
        setEmail('')
        setPassword('')
        showLoginHandler()
        
        alert("vendor register successfully")
      }
    } catch (error) {
      console.error("register failed", error)
      setError(error)

    }
  }

  return (
    <div className="registerSection">
      <form action="" className="authForm" onSubmit={handleSubmit}>
        <h3>Vendor Register</h3>

        <label htmlFor="">Username</label>
        <input type="text" name='username' value={username} onChange={(e)=>{setUsername(e.target.value)}} placeholder="Enter Your Username"  /> <br />
        <label htmlFor="">Email</label>
        <input type="text" name='email' value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder="Enter Your Email" /> <br />
        <label htmlFor="">Password</label>
        <input type="password" name='password'value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder="Enter Your Password" /> <br />

        <div className="btnSubmit">
          <button type='submit'>Submit</button>
        </div>
      </form>
    </div>
  )
}

export default RegisterForm