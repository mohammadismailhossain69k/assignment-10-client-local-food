import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext/AuthContext';
import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router';

const Login = () => {
  const {signInWithEmailAndPasswordFunc,signInWithGoogleFunc, setLoading} = useContext(AuthContext)
  // const navigate = useNavigate();
  //signin work 
  const handleSignin = (e) =>{
     e.preventDefault();
      const email = e.target.email.value;
      const password = e.target.password.value;
      console.log ({email, password})

      signInWithEmailAndPasswordFunc(email, password)
      .then(res=> {
        console.log(res)
        toast.success('Signin Successful')
      })
      .catch(e=>{
        console.log (e)
        toast.error(e.message)
      })
  }

  //google signin work
   const handleGoogleSignin = () => {
    console.log("google signin");
    signInWithGoogleFunc()
      .then((res) => {
        console.log(res);
        //user take anbo
        setLoading(false);
        toast.success("Signin Successful");
      })
      .catch((e) => {
        console.log(e);
        toast.error(e.message);
      });
  };
// if(loading) {return <loadin>}
    return (
         <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-md shadow-2xl rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-6 text-center text-white">
          Login Now !
        </h2>

        <form onSubmit={handleSignin} className="space-y-4">

          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Email
            </label>
            <input
              type="email"
              name="email"
              //defultvalue diye amra from ta create korbo 
              placeholder="Your Email"
              required
              className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>
          {/* forget passowrd*/}
           {/* <button
                className="hover:underline cursor-pointer"
                type="button"
                onClick={handleForgerPassword}
              >
                Forget Password{" "}
              </button> */}
          <button
            type="submit"
            className="w-full py-2 px-4 bg-pink-500 hover:bg-pink-600 text-white font-semibold rounded-lg transition-colors"
          >
            Login
          </button>

          {/* <!-- Google --> */}
        <button onClick={handleGoogleSignin}  class="btn bg-white text-black border-[#e5e5e5] w-full">
        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
        Login with Google
        </button>

          <p className="text-center text-white/80 mt-2">
            Already have an account?{" "}
            <a href="/resister" className="text-pink-300 hover:text-white underline">
              Resister
            </a>
          </p>
        </form>
      </div>
    </div>
    );
};

export default Login;