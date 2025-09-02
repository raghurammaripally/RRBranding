import React from "react";

export default function Contact() {
  return (
    <main className="min-h-screen bg-white px-8 md:px-24 py-16 flex flex-col items-center justify-center">
      <form className="w-full max-w-lg bg-white p-8 rounded-lg shadow-md flex flex-col gap-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in touch</h2>
        <input type="text" placeholder="Your Name" className="w-full p-4 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-gray-200" />
        <input type="email" placeholder="Your Email" className="w-full p-4 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-gray-200" />
        <textarea placeholder="Message" className="w-full p-4 border border-gray-300 rounded-lg text-lg h-32 focus:outline-none focus:ring-2 focus:ring-gray-200" />
        <button type="submit" className="w-full py-4 border border-gray-900 rounded-lg text-gray-900 bg-white hover:bg-gray-50 transition-all font-medium text-lg shadow-sm">Send Message</button>
        <div className="flex gap-4 mt-4">
          <a href="mailto:brand@rr.com" className="text-gray-600 hover:text-gray-900 underline">brand@rr.com</a>
          <a href="#" className="text-gray-600 hover:text-gray-900 underline">LinkedIn</a>
        </div>
      </form>
    </main>
  );
}
