import React from 'react';
import { Link } from 'react-router-dom';  // Import Link from react-router-dom

const AboutUs = () => {
  return (
    <div className="bg-zinc-900 min-h-screen flex flex-col items-center justify-center py-10">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-orange-500">About Us</h1>
        <p className="text-xl text-zinc-400 mt-2">Learn more about who we are and what we do.</p>
      </div>

      {/* Section Content */}
      <div className="max-w-3xl text-center px-4">
        <p className="text-lg text-zinc-100 mb-6">
          We are a passionate team committed to providing the best service and experiences for our users. Our goal is to create innovative solutions that make a meaningful impact on the community.
        </p>
        <p className="text-lg text-zinc-100 mb-6">
          Founded in 2020, we have grown from a small team to a thriving company with a wide range of services and products. Our mission is to always put our customers first and deliver high-quality results.
        </p>
        <p className="text-lg text-zinc-100 mb-6">
          Join us on our journey to make the world a better place through technology, creativity, and collaboration.
        </p>
      </div>

      {/* Developer Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 px-4 mt-10">
        {/* Developer 1 */}
        <div className="bg-zinc-900 shadow-lg rounded-lg overflow-hidden text-center p-6">
          <img
            src="../Madhu.png"
            alt="Developer 1"
            className="w-52 h-42 rounded-full mx-auto mb-4"
          />
          <h3 className="text-xl font-semibold text-zinc-500">Madhubala</h3>
          <p className="text-zinc-600">Frontend Developer</p>
        </div>

        {/* Developer 2 */}
        <div className="bg-zinc-900 shadow-lg rounded-lg overflow-hidden text-center p-6">
          <img
            src="./Pranav.png"
            alt="Developer 2"
            className="w-52 h-42 rounded-full mx-auto mb-4"
          />
          <h3 className="text-xl font-semibold text-zinc-500">Pranav Kashikey</h3>
          <p className="text-zinc-600">Backend Developer</p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-10 text-center">
        {/* Link component is used to navigate */}
        <Link to="/get-in-touch">
          <button className="bg-indigo-600 text-white py-2 px-6 rounded-md hover:bg-indigo-700 transition duration-300">
            Get in Touch
          </button>
        </Link>
      </div>
    </div>
  );
};

export default AboutUs;
