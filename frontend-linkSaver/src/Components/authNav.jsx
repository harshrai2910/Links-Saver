import { useNavigate, Link } from "react-router-dom";

export const AuthNav = ({ islogin, handleLogout, userName }) => {
  const navigate = useNavigate();

  const hour = new Date().getHours();

  let greeting = "Hello";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 18) greeting = "Good Afternoon";
  else greeting = "Good Evening";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div
          className="text-2xl font-black tracking-tighter cursor-pointer text-blue-600"
          onClick={() => navigate("/")}
        >
          Link Saver
        </div>

        <div className="md:flex items-center gap-8">
          {islogin ? (
            <span className="text-2xs">
              {greeting} <b>{userName}!</b>
            </span>
          ) : (
            ""
          )}
        </div>

        <div className="flex items-center gap-4">
          {!islogin ? (
            <>
              <button
                className="px-5 py-2 rounded-lg text-base font-medium bg-red-500 text-white border border-none hover:bg-red-600 hover:text-white transition-all"
                onClick={() => navigate("/login")}
              >
                Login
              </button>

              <button
                className="px-5 py-2 rounded-lg text-base font-medium text-white bg-blue-600 hover:bg-blue-700 transition"
                onClick={() => navigate("/signup")}
              >
                Signup
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleLogout(true)}
                className="px-5 py-2 rounded-lg text-base font-medium text-white bg-red-500 hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
