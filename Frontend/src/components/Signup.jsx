import { FaGoogle, FaGithub, FaUser, FaEnvelope, FaLock } from "react-icons/fa";

export default function Signup() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-cyan-100 flex items-center justify-center p-5">

      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* Left */}
        <div className="hidden lg:flex bg-gradient-to-br from-indigo-600 to-cyan-500 text-white p-12 flex-col justify-center">
          <h1 className="text-5xl font-bold mb-6">
            Welcome!
          </h1>

          <p className="text-lg opacity-90 leading-8">
            Create your account and start building amazing applications with our platform.
          </p>

          <div className="mt-10">
            <img
              src="https://illustrations.popsy.co/white/web-design.svg"
              alt="signup"
              className="w-full"
            />
          </div>
        </div>

        {/* Right */}
        <div className="p-8 md:p-12">

          <h2 className="text-3xl font-bold text-gray-800">
            Create Account
          </h2>

          <p className="text-gray-500 mt-2 mb-8">
            Join us today.
          </p>

          <form className="space-y-5">

            <div className="relative">
              <FaUser className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="relative">
              <FaEnvelope className="absolute left-4 top-4 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="relative">
              <FaLock className="absolute left-4 top-4 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="relative">
              <FaLock className="absolute left-4 top-4 text-gray-400" />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
            >
              Create Account
            </button>

          </form>

          <div className="my-6 flex items-center">
            <div className="flex-1 border-t"></div>
            <span className="px-4 text-gray-500 text-sm">
              OR
            </span>
            <div className="flex-1 border-t"></div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">

            <button className="flex items-center justify-center gap-3 border rounded-xl py-3 hover:bg-gray-100">
              <FaGoogle />
              Google
            </button>

            <button className="flex items-center justify-center gap-3 border rounded-xl py-3 hover:bg-gray-100">
              <FaGithub />
              GitHub
            </button>

          </div>

          <p className="text-center mt-8 text-gray-600">
            Already have an account?
            <span className="text-indigo-600 font-semibold cursor-pointer ml-1">
              Sign In
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}