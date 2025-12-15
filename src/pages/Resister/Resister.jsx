import { toast } from "react-toastify"; // ✅ toast import
import {  useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";

const SignupForm = () => {
  const { createUserWithEmailAndPasswordFunc, updateProfileFunc } = useContext(AuthContext);

  const handleSignup = (e) => {
    e.preventDefault();

    const displayName = e.target.name.value;
    const photoURL = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log(displayName, photoURL, email, password);
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}$/;

    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be at least 6 characters, include one uppercase letter, one number and one special character"
      );
      return;
    }

    createUserWithEmailAndPasswordFunc(email, password).then((userCredential) => {
      const user = userCredential.user;
      console.log(user);
      updateProfileFunc(displayName,photoURL)
      .then(res=> {
        console.log (res)
        toast.success("Signup successful!");
      })

    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-md shadow-2xl rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-6 text-center text-white">Register Now!</h2>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-white">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-white">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-white">Photo URL</label>
            <input
              type="text"
              name="photo"
              placeholder="Your photo URL here"
              className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-white">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-pink-500 hover:bg-pink-600 text-white font-semibold rounded-lg transition-colors"
          >
            Sign Up
          </button>

          <p className="text-center text-white/80 mt-2">
            Already have an account?{" "}
            <a href="/login" className="text-pink-300 hover:text-white underline">
              Sign in
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignupForm;
