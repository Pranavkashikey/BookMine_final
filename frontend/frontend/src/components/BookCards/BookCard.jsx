import axios from 'axios';
import React from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const BookCard = ({ data, favourite }) => {
  const headers={
    id:localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: data._id,
  };

  const handleRemoveBook = async()=>{
    const response = await axios.put("https://bookmine.onrender.com/api/v1/remove-book-from-favourite",{},{headers});
    toast.success(response.data.message);
  }
  return (
    
    <div className="bg-zinc-800 rounded-lg p-4 flex flex-col max-w-xs w-full mx-auto">
      <Link to={`/view-book-details/${data._id}`}>
        <div className="bg-zinc-800 rounded-lg flex flex-col h-full">
          <div className="bg-zinc-900 rounded-lg flex items-center justify-center overflow-hidden">
            <img
              src={data.url}
              alt={data.title}
              className="h-[250px]  transition-transform duration-300 transform hover:scale-105"
            />
          </div>
          <h2 className="mt-4 text-xl text-zinc-100 text-center font-semibold truncate">{data.title}</h2>
          <p className="mt-2 text-zinc-400 font-medium text-center">{data.author}</p>
          <p className="mt-2 text-zinc-200 font-semibold text-xl text-center">₹ {data.price}</p>
        </div>
      </Link>

      {favourite && (
        <button
          className="bg-orange-600 text-xl mt-4 px-4 py-2 rounded-md border border-zinc-300 text-white transition-colors duration-300 hover:bg-orange-700"
          onClick={handleRemoveBook}
        >
          Remove From Favourites
        </button>
      )}
    </div>
  
  );
};

export default BookCard;
