import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export const Login = ({ handelLogin }) => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    handelLogin(data.email, data.password);
  };
  return (
    <form action="/" method="post" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex justify-center items-center mt-10">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md flex flex-col gap-5">
          <h3 className="text-2xl font-bold text-center text-gray-800">
            Login to your account
          </h3>

          <div className="flex flex-col gap-1">
            <label className="text-gray-700 font-medium">Email</label>
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="Enter your email"
              className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-700 font-medium">Password</label>
            <input
              type="password"
              {...register("password", { required: true })}
              placeholder="Enter your password"
              className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="text-white bg-blue-600 py-3 rounded-md font-medium hover:bg-blue-700 transition active:scale-95 active:bg-blue-800"
          >
            Login
          </button>

          <p className="text-center text-gray-600">
            Don't have an account?
            <button
              onClick={() => navigate("/signup")}
              className="text-blue-600 px-1 cursor-pointer"
            >
              Signup
            </button>
          </p>
        </div>
      </div>
    </form>
  );
};
