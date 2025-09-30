import React, { useEffect, useState } from 'react';
import axios from "axios";
import BookCard from '../BookCards/BookCard';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Favourites = () => {
  const [FavouriteBooks, setFavouriteBooks] = useState([]);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get("https://bookmine.onrender.com/api/v1/get-favourites-books", { headers });
      setFavouriteBooks(response.data.data);
    };
    fetch();
  }, [FavouriteBooks]);

  return (
    <>
      {FavouriteBooks.length === 0 && (
        <div className="text-5xl font-semibold text-zinc-500 flex items-center justify-center w-full h-full">
          No Favourite Books
          <img src="./fav.png" alt="star" className="h-[10vh] m-8"/>
        </div>
      )}

      {FavouriteBooks.length > 0 && (
        <div className="grid grid-cols-1 mt-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
          {FavouriteBooks.map((item, i) => (
            <div key={i} className="w-full">
              <BookCard data={item} favourite={true} />
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Favourites;
