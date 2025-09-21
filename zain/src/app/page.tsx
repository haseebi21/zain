// src/app/page.tsx

"use client";

import React from "react";

const Home = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-6 py-12">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Mobile Technology
      </h1>

      {/* Description */}
      <p className="text-gray-700 text-center max-w-2xl mb-10">
        Mobile phones ne hamari zindagi ko asaan banaya hai. Aaj ke smartphones
        sirf call ya SMS k liye nahi balki internet, apps aur AI tools ke zariye
        hamari productivity aur entertainment dono badha dete hain.
      </p>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Card 1 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Smartphones
          </h2>
          <p className="text-gray-600 text-sm">
            High-performance mobiles with amazing cameras, AI features, aur
            gaming ke liye optimized hardware.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Foldable Phones
          </h2>
          <p className="text-gray-600 text-sm">
            Latest innovation jo ek hi device mai mobile aur tablet ka experience
            deta hai.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Budget Mobiles
          </h2>
          <p className="text-gray-600 text-sm">
            Affordable smartphones jo basic needs puri karte hain without heavy
            cost.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Home;