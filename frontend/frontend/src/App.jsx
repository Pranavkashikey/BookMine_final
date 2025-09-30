import React, { useEffect } from "react";
import Home from "./pages/Home";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import AllBooks from "./pages/AllBooks";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import AboutUs from "./pages/AboutUs";
import ViewBookDetails from "./components/ViewBookDetails/ViewBookDetails";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "./store/auth";
import Favourites from "./components/Profile/Favourites";
import UserOrderHistory from "./components/Profile/UserOrderHistory";
import Settings from "./components/Profile/Settings";
import AllOrders from "./pages/AllOrders";
import AddBooks from "./pages/AddBooks";
import GetInTouch from "./pages/GetInTouch";
import UpdateBook from "./pages/UpdateBook";
import { ToastContainer } from 'react-toastify';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.role);
  useEffect(() => {
    if (
      localStorage.getItem("id") &&
      localStorage.getItem("token") &&
      localStorage.getItem("role")
    ) {
      dispatch(authActions.login());
      dispatch(authActions.changeRole(localStorage.getItem("role")));
    }
  }, []);
  return (
    <div>
      <ToastContainer/>
      <Navbar />
      <Routes>
  <Route exact path="/" element={<Home />} />
  <Route exact path="/all-books" element={<AllBooks />} />
  <Route exact path="/LogIn" element={<LogIn />} />
  <Route exact path="/SignUp" element={<SignUp />} />
  <Route exact path="/cart" element={<Cart />} />
  <Route exact path="/profile" element={<Profile />}>
    {role === "user" ? (
      <Route index element={<Favourites />} />
    ) : (
      <Route index element={<AllOrders />} />
    )}
    {role === "admin" && (
      <>
        <Route path="add-book" element={<AddBooks />} />
      </>
    )}
    <Route path="orderHistory" element={<UserOrderHistory />} />
    <Route path="settings" element={<Settings />} />
  </Route>
  <Route path="/updateBook/:id" element={<UpdateBook />} />
  <Route exact path="/about-us" element={<AboutUs />} />
  <Route path="/get-in-touch" element={<GetInTouch />} />
  <Route exact path="view-book-details/:id" element={<ViewBookDetails />} />
</Routes>

      <Footer />
    </div>
  );
};

export default App;
