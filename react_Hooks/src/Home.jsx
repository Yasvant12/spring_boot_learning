import React from 'react';

const Home = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col-reverse lg:flex-row items-center justify-between">
        
        {/* Text Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Build Fast, Launch Faster
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Supercharge your development with reusable components and beautiful UI powered by Tailwind CSS.
          </p>
          <div className="flex justify-center lg:justify-start space-x-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
              Get Started
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Optional Image */}
        <div className="w-full lg:w-1/2 mb-10 lg:mb-0 flex justify-center">
          <img
            src="https://media.istockphoto.com/id/1014092414/photo/silhouette-of-businessman.webp?a=1&b=1&s=612x612&w=0&k=20&c=3pqzBa_hIVnCTp2oMn4NAvfgNo-LDcLxOeb93YNjcII="
            alt="Hero illustration"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
