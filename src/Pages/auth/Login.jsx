import React, { useState ,useEffect} from 'react';
import { Link } from 'react-router';
import { loginMock, isAuthenticated } from '../../utils/auth';
import { useNavigate } from 'react-router';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const navigate = useNavigate()
 



  const submit = async e => {
    e.preventDefault();
    setError('');
    setEmail('')
    setPassword('')
    if (!email) return setError('Email is required.');
    if (!password) return setError('Password is required.');
    const resp = loginMock(email,password);
    if (!resp.success) {
      setError(resp.message || 'Login failed');
      // optionally show toast
    } else {
        
        navigate('/dashboard');
    }
  };

 return (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <form 
      onSubmit={submit} 
      className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
    >
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Login</h2>

      {error && (
        <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-md px-3 py-2 mb-4">
          {error}
        </div>
      )}

      {/* Email Field */}
      <label className="block mb-4">
        <span className="text-gray-700 font-medium">Email</span>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </label>

      {/* Password Field */}
      <label className="block mb-6">
        <span className="text-gray-700 font-medium">Password</span>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </label>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          type="submit"
          className="cursor-pointer flex-1 bg-blue-600 text-white font-semibold py-2.5 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Login
        </button>
        <Link
          to="/auth/signup"
          className="cursor-pointer flex-1 text-center bg-gray-100 text-gray-700 font-semibold py-2.5 rounded-lg border hover:bg-gray-200 transition"
        >
          Sign up
        </Link>
      </div>
    </form>
  </div>
);

}
