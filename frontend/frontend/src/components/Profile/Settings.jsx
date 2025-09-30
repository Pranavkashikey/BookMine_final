import React, { useState ,useEffect} from 'react'
import Loader from "../Loader/Loader";
import axios from "axios";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const Settings = () => {

  const [Value,setValue]= useState({address: ""});
  const [ProfileData,setProfileData]=useState();
  const headers={
    id:localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const change=(e)=>{
    const {name,value}=e.target;
    setValue({...Value,[name]:value});
  };
  
  useEffect(()=>{
    const fetch=async() =>{
      const response=await axios.get(
        "https://bookmine.onrender.com/api/v1/get-user-information",{headers}
      );
      setProfileData(response.data);
      setValue({address:response.data.address});
    };
    fetch();
  },[]);
  const submitAddress=async()=>{
    const response=await axios.put("https://bookmine.onrender.com/api/v1/update-address",Value,{headers});
    toast.success(response.data.message);
  }
  return (
    <>
    {!ProfileData && (
      <div className="flex items-center justify-center h-[100%]"><Loader/></div>
    )}
    {ProfileData && (
      <div className="h-[100%] p-0 md:p-4 text-zinc-100">
        <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">Settings</h1>
        <div className="flexgap-12">
          <div className="">
            <label htmlFor="">Username</label>
            <p className="p-2 rounded bg-zinc-800 mt-2 font-semibold">{ProfileData.username}</p>
          </div>
          <div className="">
            <label htmlFor="">Email</label>
            <p className="p-2 rounded bg-zinc-800 mt-2 font-semibold">{ProfileData.email}</p>
          </div>
        </div>
        <div  className="mt-4 flex flex-col">
          <label htmlFor="">Address</label>
          <textarea name="address" rows="5" placeholder="Address" className="p-2 tounded bg-zinc-800 mt-2 font-semibold" value={Value.address} onChange={change}></textarea>
        </div>

        <div className="mt-4 flex justify-end">
          <button className="bg-yellow-500 text-zinc-900 font-semibold px-3 py-2 rounded hover:bg-yellow-400" onClick={submitAddress}>Update</button>
        </div>

      </div>
    )}
    </>
  )
}

export default Settings