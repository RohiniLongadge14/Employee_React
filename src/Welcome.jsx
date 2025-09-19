import React from 'react'
import { Link } from 'react-router-dom'

function Welcome() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-700 via-purple-700 to-pink-500 relative font-[Poppins]">
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/40 z-0" />

      {/* Navbar */}
      <nav className="relative z-10 w-full flex items-center justify-between px-8 py-5 bg-white/10 backdrop-blur-lg shadow-lg">
        <div className="flex items-center gap-2 text-3xl font-extrabold text-white tracking-wider drop-shadow">
          <svg className="w-8 h-8 text-yellow-300" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>
            Employee <span className="text-yellow-300">Management</span>
          </span>
        </div>
        <div className="flex gap-3">
          <Link
            to="/login"
            className="px-5 py-2 rounded-lg text-white font-semibold hover:bg-white/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-5 py-2 rounded-lg bg-yellow-400 text-gray-900 font-bold hover:bg-yellow-300 transition-colors duration-200 shadow focus:outline-none focus:ring-2 focus:ring-white"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-2xl bg-white/20 backdrop-blur-2xl rounded-3xl shadow-2xl p-12 mt-12 mb-12 border border-white/30 flex flex-col items-center">
          <div className="mb-6">
            <svg className="w-16 h-16 text-yellow-300 drop-shadow-lg" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4 leading-tight">
            Welcome to <span className="text-yellow-300">Employee Management</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 font-medium">
            <span className="text-yellow-200 font-semibold">Empower your HR!</span> Effortlessly manage employees, track performance, and streamline HR processes.<br />
            <span className="text-white/80">Secure, intuitive, and built for modern teams.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center w-full">
            <Link
              to="/login"
              className="px-8 py-3 rounded-xl bg-white text-blue-700 font-bold shadow-lg hover:bg-blue-100 transition text-lg"
            >
              Get Started
            </Link>
            <Link
              to="/register"
              className="px-8 py-3 rounded-xl bg-yellow-400 text-gray-900 font-bold shadow-lg hover:bg-yellow-300 transition text-lg"
            >
              Create Account
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-white/70 py-5 text-base tracking-wide">
        &copy; {new Date().getFullYear()} Employee Management. All rights reserved.
      </footer>
    </div>
  )
}

export default Welcome
