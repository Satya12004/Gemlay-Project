import React, { useRef, useState } from 'react'
import { useGoogleLogin } from "@react-oauth/google";
import { useNavigate } from 'react-router-dom';

const Login = () => {
  let navigate=useNavigate()
    const [user, setUser] = useState(null);
     const LoginWithGoogle = useGoogleLogin({
    onSuccess: credentialResponse => {
      console.log("Google login success:", credentialResponse);
      navigate('/home')
      setUser({ google: credentialResponse });
      console.log(credentialResponse)
    }, 
    
    onError: () => {
      console.error("login failed");
      alert("Google login failed");
    },
  });
    let emailRef=useRef()
    let passwordRef=useRef()
    
    const handleSubmit=()=>{
        let obj={
        email:emailRef.current.value,
         
        password:passwordRef.current.value,
        }
       if(!obj.email || !obj.password){
        return alert('please fill all the fields')
      }
         navigate('/home')
        console.log(obj)
    }
  return (
    
      <div>
   <div className="items-center gap-y-4 h-full">
  <div className="lg:col-span-2 w-full p-8 max-w-lg max-md:max-w-lg mx-auto">
    <form>
    
      <div className="space-y-6">
        <div>
          <label className="text-slate-900 text-[15px] font-medium mb-2 block">Email</label>
          <div className="relative flex items-center">
            <input ref={emailRef} name="email" type="text" required className="w-full text-sm text-slate-900 bg-slate-100 focus:bg-transparent pl-4 pr-10 py-3.5 rounded-md border border-gray-200 focus:border-blue-600 outline-none" placeholder="Enter email" />
          </div>
        </div>
        <div>
          <label className="text-slate-900 text-[15px] font-medium mb-2 block">Password</label>
          <div className="relative flex items-center">
            <input ref={passwordRef} name="password" type="password" required className="w-full text-sm text-slate-900 bg-slate-100 focus:bg-transparent pl-4 pr-10 py-3.5 rounded-md border border-gray-200 focus:border-blue-600 outline-none" placeholder="Enter password" />
          </div>
        </div>
      </div>
      <div className="mt-12">
        <button onClick={handleSubmit} type="button" className="w-full py-2.5 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer">
          Sign in
        </button>
      </div>
      <div className="my-4 flex items-center gap-4">
        <hr className="w-full border-slate-300" />
        <p className="text-sm text-slate-900 text-center">or</p>
        <hr className="w-full border-slate-300" />
      </div>
      <button onClick={() =>LoginWithGoogle()} type="button" className="w-full flex items-center justify-center gap-4 py-2.5 px-6 text-[15px] font-medium tracking-wide text-slate-900 border border-slate-300 rounded-md bg-slate-50 hover:bg-slate-100 focus:outline-none cursor-pointer">
        Continue with google
      </button>
    </form>
  </div>
</div>

    </div>
    
  )
}

export default Login
