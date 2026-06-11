

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">
          Create Your Account
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Join us and start your journey today
        </p>

        <form className="space-y-5">

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Email Address *
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Phone Number *
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="flex items-start space-x-3">
            <input type="checkbox" className="mt-1" />
            <p className="text-sm text-gray-600">
              I agree to the{" "}
              <span className="text-green-600 font-medium cursor-pointer">Terms of Service</span>{" "}
              and{" "}
              <span className="text-green-600 font-medium cursor-pointer">Privacy Policy</span>.
            </p>
          </div>

          <button
            className="w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition shadow-sm"
          >
            Create your store
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="h-px bg-gray-300 flex-1"></div>
          <span className="px-3 text-gray-500 text-sm">or sign up with</span>
          <div className="h-px bg-gray-300 flex-1"></div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <button className="border p-2 rounded hover:bg-gray-50 cursor-pointer">
                {" "}
                <img src="/icons8-google-logo-48.png"></img>
              </button>
              <button className="border p-2 rounded hover:bg-gray-50 cursor-pointer">
                <img src="/icons8-microsoft-365-48.png"></img>
              </button>
              <button className="border p-2 rounded hover:bg-gray-50 cursor-pointer">
                <img src="/icons8-linkedin.svg"></img>
              </button>
              <button className="border p-2 rounded hover:bg-gray-50 cursor-pointer">
                <img src="/icons8-facebook-48.png"></img>
              </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <span className="text-green-600 font-semibold cursor-pointer">Log in</span>
        </p>
      </div>
    </div>
  );
}