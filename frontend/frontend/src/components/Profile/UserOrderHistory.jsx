import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";
import { Link } from "react-router-dom";


const UserOrderHistory = () => {
  const [OrderHistory, setOrderHistory] = useState();

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "https://bookmine.onrender.com/api/v1/get-order-history",
        { headers }
      );
      setOrderHistory(response.data.data);
    };
    fetch();
  }, []);

  return (
    <div className=" bg-zinc-800 text-zinc-100 mt-6 flex flex-col">
      {!OrderHistory && (
        <div className="flex items-center justify-center flex-grow">
          <Loader />
        </div>
      )}
      {OrderHistory && OrderHistory.length === 0 && (
        <div className="flex-grow flex flex-col items-center justify-center p-4">
          <h1 className="text-5xl font-semibold text-zinc-500 mb-8">
            No Order History
          </h1>
          <img
            src="/order-history.png"
            alt="no order history"
            className="h-[65vh] mb-8"
          />
        </div>
      )}

      {OrderHistory && OrderHistory.length > 0 && (
        <div className="flex-grow p-3 md:p-4">
          <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
            Your Order History
          </h1>
          <div className="bg-zinc-900 w-full rounded py-2 px-4 flex gap-2">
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
            <div className="">
              <h1>Mode</h1>
            </div>
          </div>

          <div className="mt-4 max-h-[50vh] overflow-y-auto bg-zinc-900 rounded">
            {OrderHistory.map((items, i) => (
              <div
                className="w-full rounded py-2 px-4 flex gap-2 hover:bg-zinc-900"
                key={i}
              >
                <div className="w-[3%] text-center">
                  <h1>{i + 1}</h1>
                </div>
                <div className="w-[22%]">
                  <h1>
                    {items?.book ? (
                      <Link
                        to={`/view-book-details/${items.book._id}`}
                        className="hover:text-blue-500"
                      >
                        {items.book.title}
                      </Link>
                    ) : (
                      <span>No book available</span>
                    )}
                  </h1>
                </div>
                <div className="w-[45%]">
                  <h1>
                    {items?.book?.desc
                      ? `${items.book.desc.slice(0, 50)} ...`
                      : "No description available"}
                  </h1>
                </div>
                <div className="w-[9%]">
                  <h1>₹ {items?.book?.price ?? "N/A"}</h1>
                </div>
                <div className="w-[16%]">
                  <h1
                    className={
                      items.status === "Order Placed"
                        ? "text-green-500 font-semibold"
                        : items.status === "canceled"
                        ? "text-red-500 font-semibold"
                        : "font-semibold"
                    }
                  >
                    {items.status}
                  </h1>
                </div>
                <div className=" w-[5%]">
                  <h1 className="text-zinc-400">COD</h1>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserOrderHistory;
