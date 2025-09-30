import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddBooks = () => {
  const [Data, setData] = useState({
    url: "",
    title: "",
    author: "",
    price: "",
    desc: "",
    language: "",
  });

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const change = (e) => {
    const { name, value } = e.target;
    setData({ ...Data, [name]: value });
  };

  const submit = async () => {
    try {
      if (
        Data.url === "" ||
        Data.title === "" ||
        Data.author === "" ||
        Data.price === "" ||
        Data.desc === "" ||
        Data.language === ""
      ) {
        toast.error("All fields are required");
      } else {
        const response = await axios.post("https://bookmine.onrender.com/api/v1/add-book", Data, { headers });
        setData({
          url: "",
          title: "",
          author: "",
          price: "",
          desc: "",
          language: "",
        });
        toast.success(response.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="h-[100%] md:p-8 ">
      <h1 className="text-3xl md:text-4xl font-semibold text-zinc-500 ">Add Book</h1>
      <div className=" p-1 bg-zinc-800 rounded">
        <div className=" grid grid-cols-1 md:grid-cols-1 gap-1 ">
          <div>
            <label htmlFor="url" className="text-zinc-400">Image URL</label>
            <input
              type="text"
              id="url"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-md outline-none"
              placeholder="URL of image"
              name="url"
              required
              value={Data.url}
              onChange={change}
            />
          </div>

          <div>
            <label htmlFor="title" className="text-zinc-400">Title of Book</label>
            <input
              type="text"
              id="title"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-md outline-none"
              placeholder="Title of book"
              name="title"
              required
              value={Data.title}
              onChange={change}
            />
          </div>

          <div>
            <label htmlFor="author" className="text-zinc-400">Author of Book</label>
            <input
              type="text"
              id="author"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-md outline-none"
              placeholder="Author of book"
              name="author"
              required
              value={Data.author}
              onChange={change}
            />
          </div>

          <div>
            <label htmlFor="language" className="text-zinc-400">Language</label>
            <input
              type="text"
              id="language"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-md outline-none"
              placeholder="Language of book"
              name="language"
              required
              value={Data.language}
              onChange={change}
            />
          </div>

          <div>
            <label htmlFor="price" className="text-zinc-400">Price</label>
            <input
              type="number"
              id="price"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-md outline-none"
              placeholder="Price of book"
              name="price"
              required
              value={Data.price}
              onChange={change}
            />
          </div>

          <div className="col-span-2">
            <label htmlFor="desc" className="text-zinc-400">Description of Book</label>
            <textarea
              id="desc"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-3 rounded-md outline-none"
              rows="5"
              placeholder="Description of book"
              name="desc"
              required
              value={Data.desc}
              onChange={change}
            />
          </div>
        </div>

        <button
          className="mt-6 px-4 py-3 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 transition-all w-full md:w-auto"
          onClick={submit}
        >
          Add Book
        </button>
      </div>
    </div>
  );
};

export default AddBooks;
