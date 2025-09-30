import React, { useState, useEffect } from 'react';
import { authActions } from "../store/auth";
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const LogIn = () => {
  const [Values, setValues] = useState({
    username: "", 
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const change = (e) => {
    const { name, value } = e.target;
    setValues({ ...Values, [name]: value });
  };

  const submit = async () => {
    try {
      if (Values.username === "" || Values.password === "") {
        toast.error("All fields are required");
      } else {
        const response = await axios.post("https://bookmine.onrender.com/api/v1/sign-in", Values);
        dispatch(authActions.login());
        dispatch(authActions.changeRole(response.data.role));
        localStorage.setItem("id", response.data.id);
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        navigate("/profile");
      }
    } catch (error) {
      toast.success(error.response.data.message);
    }
  };

  useEffect(() => {
    const formElement = document.getElementById('login-form');
    formElement.classList.add('opacity-0');
    setTimeout(() => {
      formElement.classList.remove('opacity-0');
      formElement.classList.add('transition-opacity', 'opacity-100');
    }, 200);
  }, []);

  return (
    <div className="h-screen bg-zinc-900 flex items-center justify-center">
      <div id="login-form" className="bg-zinc-800 rounded-lg px-8 py-5 w-full md:w-3/6 lg:w-2/6 opacity-0">
        <p className="text-zinc-200 text-xl text-center">LogIn</p>
        <div className="mt-4">
          <div className="mt-4 relative">
            <label htmlFor="username" className="text-zinc-400">Username</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none border-2 border-transparent focus:border-blue-500 focus:ring-0"
              placeholder="Username"
              name="username"
              required
              value={Values.username}
              onChange={change}
            />
            <span className="absolute left-0 bottom-0 w-full h-1 bg-blue-500 transition-all duration-300 transform scale-x-0 focus:scale-x-100"></span>
          </div>

          <div className="mt-4 relative">
            <label htmlFor="password" className="text-zinc-400">Password</label>
            <input
              type="password"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none border-2 border-transparent focus:border-blue-500 focus:ring-0"
              placeholder="Password"
              name="password"
              required
              value={Values.password}
              onChange={change}
            />
            <span className="absolute left-0 bottom-0 w-full h-1 bg-blue-500 transition-all duration-300 transform scale-x-0 focus:scale-x-100"></span>
          </div>

          <div className="mt-4">
            <button 
              className="w-full mt-2 bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600 transition-transform duration-300 transform hover:scale-105"
              onClick={submit}>
              LogIn
            </button>
          </div>

          <p className="flex mt-4 items-center justify-center text-zinc-200 font-semibold">Or</p>
          <p className="flex mt-4 items-center justify-center text-zinc-500 font-semibold">
            Don't have an account? &nbsp;
            <Link to="/signup" className=" text-white hover:text-blue-500">
              <u>SignUp</u>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
