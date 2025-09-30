import React, { useState, useEffect } from 'react';
import Loader from '../components/Loader/Loader';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AiFillDelete } from 'react-icons/ai';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Cart = () => {
  const navigate = useNavigate();
  const [Cart, setCart] = useState();
  const [Total, setTotal] = useState(0);

  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get('https://bookmine.onrender.com/api/v1/get-user-cart', { headers });
      setCart(res.data.data);
    };
    fetch();
  }, [Cart]);

  useEffect(() => {
    if (Cart && Cart.length > 0) {
      let total = 0;
      Cart.map((items) => {
        total += items.price;
      });
      setTotal(total);
    }
  }, [Cart]);

  const deleteItem = async (bookid) => {
    const response = await axios.put(
      `https://bookmine.onrender.com/api/v1/remove-from-cart/${bookid}`,
      {},
      { headers }
    );
    toast.error(response.data.message);
  };

  const PlaceOrder = async () => {
    try {
      const response = await axios.post(
        `https://bookmine.onrender.com/api/v1/place-order`,
        { order: Cart },
        { headers }
      );
      toast.success(response.data.message);
      navigate('/profile/orderHistory');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 px-4 lg:px-12 py-8">
      {!Cart && (
        <div className="w-full h-full flex items-center justify-center">
          <Loader />
        </div>
      )}
      {Cart && Cart.length === 0 && (
        <div className="h-full flex items-center justify-center flex-col">
          <h1 className="text-5xl lg:text-6xl font-semibold text-zinc-400">
            Empty Cart
          </h1>
          <img src="./shopping.png" alt="empty cart" className="lg:h-[50vh] w-auto " />
        </div>
      )}
      {Cart && Cart.length > 0 && (
        <>
          <h1 className="text-4xl lg:text-5xl font-semibold text-zinc-500 mb-8">Your Cart</h1>
          {Cart.map((items, i) => (
            <div
              className="w-full my-4 rounded-lg flex flex-col md:flex-row p-4 bg-zinc-800 justify-between items-center"
              key={i}
            >
              <img
                src={items.url}
                alt={items.title}
                className="h-[30vh] md:h-[40vh] object-contain mb-4 md:mb-0 rounded-md w-full md:w-[40%] lg:w-[30%]"
              />
              <div className="w-full md:w-[50%] lg:w-[45%] px-4 flex flex-col justify-between">
                <h1 className="text-2xl text-zinc-100 font-semibold text-start mt-2 md:mt-4">{items.title}</h1>
                <p className="text-sm text-zinc-300 mt-2 hidden lg:block">{items.desc.slice(0, 100)}...</p>
                <p className="text-sm text-zinc-300 mt-2 hidden md:block lg:hidden">{items.desc.slice(0, 65)}...</p>
                <p className="text-sm text-zinc-300 mt-2 block md:hidden">{items.desc.slice(0, 100)}...</p>
              </div>
              <div className="flex mt-4 w-full md:w-auto items-center justify-between md:justify-start">
                <h2 className="text-zinc-100 text-3xl font-semibold">₹ {items.price}</h2>
                <button
                  className="bg-red-100 text-red-700 border-red-700 rounded-full p-2 mt-4 md:mt-0 md:ms-8"
                  onClick={() => deleteItem(items._id)}
                >
                  <AiFillDelete />
                </button>
              </div>
            </div>
          ))}
        </>
      )}

      {Cart && Cart.length > 0 && (
        <div className="h-auto mt-4 w-full flex items-center justify-end">
          <div className="p-4 bg-zinc-800 rounded w-full max-w-sm md:max-w-md">
            <h1 className="text-3xl text-zinc-200 font-semibold">Total Amount</h1>
            <div className="mt-3 flex items-center justify-between text-xl text-zinc-200">
              <h2>{Cart.length} books</h2> <h2>₹ {Total}</h2>
            </div>
            <div className="w-full mt-3">
              <button
                className="bg-zinc-100 rounded px-4 py-2 flex justify-center w-full font-semibold hover:bg-zinc-300"
                onClick={PlaceOrder}
              >
                Place Your Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
