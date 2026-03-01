import React from "react";
import { Link } from "react-router-dom";
import { Home, ArrowLeft, Search, AlertCircle } from "lucide-react";

const NotFound = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 transition-colors duration-700">
      {/* Animated Background Icons */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large Decorative Icons */}
        <div className="absolute top-10 left-10 text-gray-200/30 dark:text-zinc-800/30 animate-float-slow">
          <AlertCircle className="w-32 h-32 md:w-48 md:h-48" strokeWidth={1} />
        </div>
        <div className="absolute top-40 right-20 text-gray-200/30 dark:text-zinc-800/30 animate-float-slower">
          <Search className="w-24 h-24 md:w-36 md:h-36" strokeWidth={1} />
        </div>
        <div className="absolute bottom-20 left-1/4 text-gray-200/30 dark:text-zinc-800/30 animate-float">
          <Home className="w-28 h-28 md:w-40 md:h-40" strokeWidth={1} />
        </div>
        <div className="absolute bottom-40 right-10 text-gray-200/30 dark:text-zinc-800/30 animate-float-slow">
          <AlertCircle className="w-20 h-20 md:w-32 md:h-32" strokeWidth={1} />
        </div>

        {/* Floating Particles */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-indigo-400/40 dark:bg-indigo-500/40 rounded-full animate-ping-slow"></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-400/40 dark:bg-purple-500/40 rounded-full animate-ping-slower"></div>
        <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-indigo-400/40 dark:bg-indigo-500/40 rounded-full animate-ping"></div>
        <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-purple-400/40 dark:bg-purple-500/40 rounded-full animate-ping-slow"></div>

        {/* Gradient Orbs */}
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-gradient-to-br from-indigo-200/20 to-purple-200/20 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-gradient-to-tr from-purple-200/20 to-indigo-200/20 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-full blur-3xl animate-pulse-slower"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        {/* 404 Text */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-[150px] sm:text-[200px] md:text-[280px] lg:text-[350px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-500 animate-gradient-shift drop-shadow-2xl select-none">
            404
          </h1>

          {/* Glowing Line */}
          <div className="w-32 h-1.5 mx-auto mb-6 bg-gradient-to-r from-transparent via-indigo-500 to-transparent dark:via-indigo-400 rounded-full animate-pulse-slow"></div>
        </div>

        {/* Error Message */}
        <div className="text-center max-w-2xl mb-12 animate-slide-up space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-zinc-100 mb-4 transition-colors duration-700">
            Oops! Page Not Found
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up-delayed">
          {/* Go Home Button */}
          <Link
            to="/"
            className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 dark:from-indigo-500 dark:to-purple-500 dark:hover:from-indigo-600 dark:hover:to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-indigo-500/50 dark:hover:shadow-indigo-400/30 transform hover:scale-105 active:scale-95 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
            <span className="relative flex items-center gap-2 text-base sm:text-lg">
              <Home className="w-5 h-5 group-hover:rotate-12 transition-transform duration-500" />
              Back to Home
            </span>
          </Link>

          {/* Go Back Button */}
          <button
            onClick={() => window.history.back()}
            className="group relative px-8 py-4 bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700 text-gray-700 dark:text-zinc-200 font-semibold rounded-2xl border-2 border-gray-200 dark:border-zinc-700 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-md hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-50/0 via-indigo-50/50 to-indigo-50/0 dark:from-indigo-900/0 dark:via-indigo-900/30 dark:to-indigo-900/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
            <span className="relative flex items-center gap-2 text-base sm:text-lg">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-500" />
              Go Back
            </span>
          </button>
        </div>

        {/* Additional Help Text */}
        <div className="mt-12 text-center animate-fade-in-delayed">
          <p className="text-sm text-gray-500 dark:text-zinc-500 mb-2 transition-colors duration-700">
            Lost? Here are some helpful links:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 underline-offset-4 hover:underline transition-all duration-300"
            >
              Dashboard
            </Link>
            <span className="text-gray-300 dark:text-zinc-700">•</span>
            <Link
              to="/admissions/new"
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 underline-offset-4 hover:underline transition-all duration-300"
            >
              Admissions
            </Link>
            <span className="text-gray-300 dark:text-zinc-700">•</span>
            <Link
              to="/exams/form"
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 underline-offset-4 hover:underline transition-all duration-300"
            >
              Exams
            </Link>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(-5deg);
          }
        }

        @keyframes float-slower {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-40px) rotate(3deg);
          }
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slide-up {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes ping-slow {
          75%,
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        @keyframes ping-slower {
          75%,
          100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes pulse-slower {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }

        .animate-float-slower {
          animation: float-slower 10s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fade-in 1s ease-out 0.4s backwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out 0.2s backwards;
        }

        .animate-slide-up-delayed {
          animation: slide-up 0.8s ease-out 0.4s backwards;
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }

        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-ping-slower {
          animation: ping-slower 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default NotFound;
