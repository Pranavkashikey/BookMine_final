import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const GetInTouch = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFormStatus('Please fill in all fields.');
      return;
    }

    try {
      const response = await axios.post("https://bookmine.onrender.com/api/v1/contact", formData, {
        headers: { "Content-Type": "application/json" },
      });
      setFormStatus('Your message has been sent successfully!');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      toast.error(response.data.message);
    } catch (error) {
      setFormStatus('An error occurred while sending your message. Please try again.');
      console.error(error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-900 p-6">
      <div className="w-full max-w-2xl bg-zinc-800 text-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold text-center mb-4">Get In Touch</h2>
        <p className="text-center text-zinc-400 mb-6">
          We'd love to hear from you. Please fill out the form below to reach out to us.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-zinc-300">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-2 p-3 w-full bg-zinc-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your name"
              required
            />
          </div>

          {/* Email Field */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-2 p-3 w-full bg-zinc-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your email address"
              required
            />
          </div>

          {/* Subject Field */}
          <div className="mb-4">
            <label htmlFor="subject" className="block text-sm font-medium text-zinc-300">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="mt-2 p-3 w-full bg-zinc-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Subject of your message"
              required
            />
          </div>

          {/* Message Field */}
          <div className="mb-4">
            <label htmlFor="message" className="block text-sm font-medium text-zinc-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="mt-2 p-3 w-full bg-zinc-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your message"
              rows="6"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full p-3 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600 transition-all"
          >
            Send Message
          </button>
        </form>

        {/* Status Message */}
        {formStatus && (
          <div
            className={`mt-4 text-center text-lg font-semibold ${
              formStatus.includes('success') ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {formStatus}
          </div>
        )}
      </div>
    </div>
  );
};

export default GetInTouch;
