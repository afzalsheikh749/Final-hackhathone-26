import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  GoogleAuthProvider, 
  signInWithPopup 
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isSignup) {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        // Naye user ka data Firestore mein save karein
        await setDoc(doc(db, "users", res.user.uid), {
          email,
          role: 'learner',
          createdAt: new Date()
        });
        navigate('/onboarding');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        navigate('/dashboard');
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const googleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-white w-full max-w-md p-10 rounded-[40px] shadow-sm border border-gray-100">
        <div className="text-center mb-10">
          <div className="bg-brand-teal w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-2xl mx-auto mb-4">
            H
          </div>
          <h1 className="text-3xl font-black text-gray-900">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-gray-400 mt-2 font-medium">
            {isSignup ? "Join the community today" : "Log in to your help hub"}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-teal-500 font-medium" 
              placeholder="name@example.com"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <input 
              type="password" 
              className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-teal-500 font-medium" 
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="w-full bg-brand-dark text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:opacity-90 transition-all">
            {isSignup ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <div className="mt-6">
          <button 
            onClick={googleLogin}
            className="w-full bg-white border border-gray-200 text-gray-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-50 transition-all"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5" alt="google" />
            Continue with Google
          </button>
        </div>

        <p className="text-center mt-8 text-sm font-bold text-gray-400">
          {isSignup ? "Already have an account?" : "Don't have an account?"} 
          <button 
            onClick={() => setIsSignup(!isSignup)} 
            className="text-brand-teal ml-2 hover:underline"
          >
            {isSignup ? "Sign In" : "Create one"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;



// import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { signInWithEmailAndPassword } from 'firebase/auth'
// import { auth } from '../firebase.js'

// export default function Login() {
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)
//   const navigate = useNavigate()

//   async function handleSubmit(event) {
//     event.preventDefault()
//     setError('')
//     setLoading(true)

//     try {
//       await signInWithEmailAndPassword(auth, email.trim(), password)
//       navigate('/')
//     } catch (err) {
//       setError('Invalid credentials. Please check your email and password.')
//       console.error(err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
//       <div className="mb-8 space-y-2">
//         <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Access your account</p>
//         <h1 className="text-3xl font-semibold text-slate-900">Login</h1>
//         <p className="text-slate-600">Sign in to create posts and manage your personal feed.</p>
//       </div>

//       {error && <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

//       <form onSubmit={handleSubmit} className="space-y-5">
//         <label className="block">
//           <span className="text-sm font-medium text-slate-700">Email</span>
//           <input
//             type="email"
//             value={email}
//             onChange={e => setEmail(e.target.value)}
//             required
//             className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
//             placeholder="you@example.com"
//           />
//         </label>

//         <label className="block">
//           <span className="text-sm font-medium text-slate-700">Password</span>
//           <input
//             type="password"
//             value={password}
//             onChange={e => setPassword(e.target.value)}
//             required
//             className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
//             placeholder="Enter your password"
//           />
//         </label>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
//         >
//           {loading ? 'Signing in…' : 'Login'}
//         </button>
//       </form>

//       <p className="mt-6 text-center text-sm text-slate-600">
//         New to the app?{' '}
//         <Link to="/signup" className="font-semibold text-slate-900 hover:text-slate-700">
//           Create an account
//         </Link>
//       </p>
//     </div>
//   )
// }
