import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth, db } from '../firebase'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'

const roles = ['Need Help', 'Can Help', 'Both']

const Auth = () => {
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState(roles[0])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (auth.currentUser) {
      navigate('/dashboard')
    }
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (isSignup && password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      if (isSignup) {
        const result = await createUserWithEmailAndPassword(auth, email.trim(), password)
        await setDoc(doc(db, 'users', result.user.uid), {
          name: name.trim(),
          email: email.trim(),
          role,
          createdAt: serverTimestamp(),
        })
        navigate('/dashboard')
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password)
        navigate('/dashboard')
      }
    } catch (err) {
      console.error('Auth Error:', err.code, err.message)
      
      // Specific error messages
      let errorMsg = 'Unable to authenticate. Please try again.'
      if (err.code === 'auth/invalid-credential') {
        errorMsg = 'Invalid email or password. Please check and try again.'
      } else if (err.code === 'auth/user-not-found') {
        errorMsg = 'No account found with this email. Please sign up first.'
      } else if (err.code === 'auth/wrong-password') {
        errorMsg = 'Incorrect password. Please try again.'
      } else if (err.code === 'auth/email-already-in-use') {
        errorMsg = 'An account with this email already exists. Try logging in.'
      } else if (err.code === 'auth/weak-password') {
        errorMsg = 'Password must be at least 6 characters long.'
      } else if (err.code === 'auth/invalid-email') {
        errorMsg = 'Please enter a valid email address.'
      }
      
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider()
    setLoading(true)
    setError('')

    try {
      await signInWithPopup(auth, provider)
      navigate('/dashboard')
    } catch (err) {
      console.error(err)
      setError('Google sign-in failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,95,70,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.14),transparent_40%),#f8fafc] py-16 px-4">
      <div className="mx-auto max-w-4xl rounded-[40px] bg-white/90 border border-slate-200/70 shadow-2xl backdrop-blur-xl overflow-hidden">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-10 bg-gradient-to-br from-slate-950 via-emerald-700 to-cyan-600 text-white">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em]">
                HelpHub AI
              </div>
              <div>
                <h1 className="text-4xl font-black tracking-tight">{isSignup ? 'Create your premium account' : 'Welcome back to HelpHub AI'}</h1>
                <p className="mt-4 max-w-md text-slate-200/90 leading-7">
                  {isSignup
                    ? 'Join the community, save your profile and start helping or asking for support instantly.'
                    : 'Sign in to continue to your personalized dashboard, requests, and messaging hub.'}
                </p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/10 p-6 shadow-xl shadow-slate-900/10">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-200/80">Fast actions</p>
                <ul className="mt-4 space-y-3 text-slate-100">
                  <li className="inline-flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/15">✓</span>
                    Premium signup flow
                  </li>
                  <li className="inline-flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/15">✓</span>
                    Secure Firebase auth
                  </li>
                  <li className="inline-flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/15">✓</span>
                    Save user profile to Firestore
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="p-8 sm:p-10">
            <div className="mb-8 flex flex-col gap-3 rounded-[32px] border border-slate-200 bg-slate-50 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <button
                  className={`w-full rounded-3xl px-5 py-3 text-sm font-semibold transition ${!isSignup ? 'bg-slate-950 text-white shadow-lg' : 'bg-transparent text-slate-700 hover:text-slate-900'}`}
                  onClick={() => setIsSignup(false)}
                  type="button"
                >
                  Login
                </button>
                <button
                  className={`w-full rounded-3xl px-5 py-3 text-sm font-semibold transition ${isSignup ? 'bg-slate-950 text-white shadow-lg' : 'bg-transparent text-slate-700 hover:text-slate-900'}`}
                  onClick={() => setIsSignup(true)}
                  type="button"
                >
                  Signup
                </button>
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
              <div className="mb-6 flex flex-col gap-2">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{isSignup ? 'Create an account' : 'Login'}</p>
                <h2 className="text-3xl font-bold text-slate-950">{isSignup ? 'Start with your profile' : 'Enter your details'}</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {isSignup && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      required={isSignup}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@help hub.ai"
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    required
                  />
                </div>

                {isSignup && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Confirm password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat your password"
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      required={isSignup}
                    />
                  </div>
                )}

                {isSignup && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Role</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    >
                      {roles.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                )}

                {error && (
                  <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-3xl bg-slate-950 px-6 py-4 text-base font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? 'Processing...' : isSignup ? 'Create account' : 'Sign in'}
                </button>
              </form>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full rounded-3xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  Continue with Google
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Auth
