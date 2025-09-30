import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Loader from '../components/Loader/Loader';
import { FaUser, FaCheck } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { IoOpenOutline } from "react-icons/io5";
import SeeUserData from './SeeUserData';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AllOrders = () => {
  const [allOrders, setAllOrders] = useState(null);
  const [options, setOptions] = useState(-1);
  const [loading, setLoading] = useState(true);
  const [Values, setValues] = useState({ status: '' });
  const [userDiv, setUserDiv] = useState("hidden"); // Modal visibility state (true = visible)
  const [userDivData, setUserDivData] = useState(null); // Store user data for the modal

  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          'https://bookmine.onrender.com/api/v1/get-all-orders',
          { headers }
        );
        setAllOrders(response.data.data.slice(0, -1));
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const change = (e) => {
    const { value } = e.target;
    setValues({ status: value });
  };

  const submitChanges = async (index) => {
    const id = allOrders[index]._id;
    try {
      const response = await axios.put(
        `https://bookmine.onrender.com/api/v1/update-status/${id}`,
        Values,
        { headers }
      );
      toast.success(response.data.message);
      const updatedOrders = [...allOrders];
      updatedOrders[index].status = Values.status;
      setAllOrders(updatedOrders);
      setOptions(-1);
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update the status.');
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!allOrders || allOrders.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center text-zinc-100">
        <h1>No orders available</h1>
      </div>
    );
  }

  return (
    <>
      <div className="h-full p-4 text-zinc-100 overflow-x-hidden">
        <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
          All Orders
        </h1>

        {/* Table Header */}
        <div className="flex gap-2 bg-zinc-800 py-2 px-4 rounded hidden md:flex">
          <div className="w-[3%] text-center">
            <h1>Sr.</h1>
          </div>
          <div className="w-[22%]">
            <h1>Books</h1>
          </div>
          <div className="w-[45%]">
            <h1>Description</h1>
          </div>
          <div className="w-[9%]">
            <h1>Price</h1>
          </div>
          <div className="w-[16%]">
            <h1>Status</h1>
          </div>
          <div className="w-[5%]">
            <h1>
              <FaUser />
            </h1>
          </div>
        </div>

        {/* Table Rows */}
        {allOrders.map((order, index) => (
          <div
            key={order.book?._id || index}
            className="flex flex-col md:flex-row items-center gap-2 bg-zinc-800 py-2 px-4 rounded mb-2 hover:bg-zinc-900 transition-all duration-300"
          >
            <div className="w-full md:w-[3%] text-center">
              <h1>{index + 1}</h1>
            </div>

            <div className="w-full md:w-[22%]">
              <Link
                to={`/view-book-details/${order.book?._id}`}
                className="hover:text-blue-300 truncate"
              >
                {order.book?.title || 'Unknown Book'}
              </Link>
            </div>

            <div className="hidden md:block w-[45%]">
              <h1 className="truncate">{order.book?.desc?.slice(0, 50) || ''}...</h1>
            </div>

            <div className="w-full md:w-[9%] text-center">
              <h1>₹ {order.book?.price || 'N/A'}</h1>
            </div>

            <div className="w-full md:w-[16%]">
              <button
                className="hover:scale-105 transition-all duration-300"
                onClick={() => setOptions(options === index ? -1 : index)}
              >
                {order.status === 'Order Placed' ? (
                  <span className="text-yellow-500">{order.status}</span>
                ) : order.status === 'Canceled' ? (
                  <span className="text-red-500">{order.status}</span>
                ) : (
                  <span className="text-green-500">{order.status}</span>
                )}
              </button>

              {options === index && (
                <div className="flex items-center mt-2 gap-2">
                  <select
                    name="status"
                    className="bg-gray-800 text-white px-2 py-1 rounded"
                    onChange={change}
                    value={Values.status}
                  >
                    {['Order Placed', 'Out for delivery', 'Delivered', 'Cancelled'].map(
                      (status, i) => (
                        <option value={status} key={i}>
                          {status}
                        </option>
                      )
                    )}
                  </select>
                  <button
                    className="text-green-500 hover:text-pink-600"
                    onClick={() => submitChanges(index)}
                  >
                    <FaCheck />
                  </button>
                </div>
              )}
            </div>

            <div className="w-[10%] md:w-[5%]">
              <button
                className="text-xl hover:text-orange-500"
                onClick={() => {
                  setUserDiv("fixed"); // Show the modal
                  setUserDivData(order.user); // Set the user data for the modal
                }}
              >
                <IoOpenOutline />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* User Data Modal */}
      {userDiv && userDivData && (
        <SeeUserData
          userDivData={userDivData}
          userDiv={userDiv}
          setUserDiv={setUserDiv}
        />
      )}
    </>
  );
};

export default AllOrders;
