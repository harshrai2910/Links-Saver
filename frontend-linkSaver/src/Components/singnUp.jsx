import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { signupFromServer } from "../services/linkServices";

export const Signup = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      console.log("not matched password", data.password, data.confirmPassword);
      return;
    }

    try {
      const res = await signupFromServer(data);

      if (res.message === "success") {
        navigate("/login");
        // reset();
      }
    } catch (err) {
      console.log("error while signup");
    }
  };
  return (
    <>
      <div className="flex items-center justify-center p-5">
        <div className="bg-white border border-none w-full max-w-2xl p-8 rounded-xl shadow-lg">
          <form action="/" method="post" onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold text-gray-800">
                Create Your Account
              </h1>
              <p className="text-gray-500 mt-2">
                Join us today! It only takes a minute.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-5">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  {...register("firstName", { required: true })}
                  placeholder="John"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  {...register("lastName", { required: true })}
                  placeholder="Doe"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                {...register("email", { required: true })}
                placeholder="name@company.com"
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  {...register("password", {
                    required: true,
                    pattern: /[!@#$%^&*(),.?":{}|<>]/,
                  })}
                  placeholder="••••••••"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  {...register("confirmPassword", {
                    required: true,
                    pattern: /[!@#$%^&*(),.?":{}|<>]/,
                  })}
                  placeholder="••••••••"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full text-white bg-blue-600 py-3 rounded-md font-medium hover:bg-blue-700 transition active:scale-95 active:bg-blue-800"
            >
              Sign Up
            </button>
          </form>
          <div className="flex items-center justify-center mt-3">
            <p>
              already have an account?
              <button
                onClick={() => navigate("/login")}
                className="text-blue-600 cursor-pointer px-1"
              >
                login
              </button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
