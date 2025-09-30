import axios from "axios";
import React, { useState, useEffect } from 'react';
import Loader from "../Loader/Loader"; // Assuming you have a loader component.
import { Link, useParams } from 'react-router-dom';
import { GrLanguage } from 'react-icons/gr'; // Assuming you're using this for the language icon.
import { FaHeart } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const ViewBookDetails = () => {
  const { id } = useParams(); // Fetching the ID from the URL parameters.
  const [data, setData] = useState(null); // Initializing the state as null to handle the loading state.
  const [loading, setLoading] = useState(true); // Adding a loading state to handle fetching state.
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);
  const navigate=useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get(`https://bookmine.onrender.com/api/v1/get-book-by-id/${id}`);
        setData(response.data.data); // Storing the data received from the API.
        setLoading(false); // Mark as not loading once the data is fetched.
      } catch (error) {
        console.error("Error fetching book details:", error);
        setLoading(false); // Stop loading if there is an error.
      }
    };
    fetch();
  }, [id]); // Adding `id` to the dependency array to refetch data when `id` changes.

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: id,
  };

  const handleFavourite = async () => {
    try {
      const response = await axios.put(
        "https://bookmine.onrender.com/api/v1/add-book-to-favourite",
        { bookid: id, id: localStorage.getItem("id") }, // Pass both bookid and user id in the body
        { headers }
      );
      toast.success(response.data.message); // Show a success message when the request is successful
    } catch (error) {
      console.error("Error adding book to favourites:", error);
      toast.error("Something went wrong while adding the book to favourites.");
    }
  };

  const handleCart = async () => {
    try {
      const response = await axios.put("https://bookmine.onrender.com/api/v1/add-to-cart", {}, { headers });
      toast.success(response.data.message);
    } catch (error) {
      console.error("Error adding book to cart:", error);
      toast.error("Something went wrong while adding the book to the cart.");
    }
  };

  const deleteBook=async()=>{
    const response=await axios.delete("https://bookmine.onrender.com/api/v1/delete-book",{headers});
    toast.success(response.data.message);
    navigate("/all-books");
  }
 

  return (
    <>
      {loading ? (
        <div className="h-screen bg-zinc-900 flex items-center justify-center">
          <Loader /> {/* Show loader while loading */}
        </div>
      ) : (
        <div className="px-4 sm:px-12 py-8 bg-zinc-900 flex flex-col lg:flex-row gap-8">
          <div className="flex flex-col lg:flex-row bg-zinc-800 p-6 lg:p-12 rounded-lg gap-8 lg:w-3/6 w-full">
            {/* Check if the image URL exists before rendering */}
            <img src={data.url} alt={data.title} className="h-[70vh] md:h-[60vh] lg:h-[70vh] rounded-lg" />
            {isLoggedIn === true && role === "user" && (
              <div className="flex flex-col md:flex-row flex-row lg:flex-col gap-4 lg:mt-0 mt-4">
                <button
                  className="bg-white rounded lg:rounded-full text-4xl lg:text-3xl mt-0 lg:mt-8 p-3 text-red-500 flex items-center justify-center hover:text-red-300"
                  onClick={handleFavourite}
                >
                  <FaHeart />
                  <span className="ms-4 block lg:hidden">Favourites</span>
                </button>
                <button
                  className="text-white rounded lg:rounded-full text-4xl lg:text-3xl mt-0 lg:mt-8 p-2 bg-blue-500 flex items-center justify-center hover:text-blue-300"
                  onClick={handleCart}
                >
                  <FaShoppingCart /> <span className="ms-4 block lg:hidden">Add to Cart</span>
                </button>
              </div>
            )}
            {isLoggedIn === true && role === "admin" && (
              <div className="flex flex-col md:flex-row flex-row lg:flex-col gap-4 lg:mt-0 mt-4">
                <Link to={`/updateBook/${id}`} className="bg-white rounded lg:rounded-full text-4xl lg:text-3xl mt-0 lg:mt-8 p-3 flex items-center justify-center hover:text-red-300">
                  <FaEdit />
                  <span className="ms-4 block lg:hidden">Edit</span>
                </Link>
                <button className="text-red-500 rounded lg:rounded-full text-4xl lg:text-3xl mt-0 lg:mt-8 p-2 bg-white flex items-center justify-center hover:text-blue-300" onClick={deleteBook}>
                  <MdDelete /> <span className="ms-4 block lg:hidden">Delete Book</span>
                </button>
              </div>
            )}
          </div>

          <div className="p-4 sm:p-8 w-full lg:w-3/6">
            <h1 className="text-2xl sm:text-4xl text-zinc-300 font-semibold">{data.title}</h1>
            <p className="text-zinc-400 mt-1 text-lg">by {data.author}</p>
            <p className="text-zinc-500 mt-4 text-lg">{data.desc}</p>
            <p className="flex mt-4 items-center justify-start text-zinc-400 text-lg">
              <GrLanguage className="mr-2" />
              {data.language}
            </p>
            <p className="mt-4 text-zinc-100 text-3xl font-semibold">
              Price: ₹ {data.price}
            </p>
            <button className="text-xl bg-yellow-500 text-white mt-8 border border-yellow-800 rounded hover:bg-yellow-300 p-4" >Buy Now</button>
          </div>
        </div>
      )}
    </>
  );
};

export default ViewBookDetails;
