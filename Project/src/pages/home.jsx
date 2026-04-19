import React, { useEffect, useState } from 'react'
import { collection, query, where, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'

function formatDate(timestamp) {
  if (!timestamp) return 'Just now'
  if (timestamp.toDate) {
    return new Date(timestamp.toDate()).toLocaleString()
  }
  return new Date(timestamp).toLocaleString()
}

export default function Home({ user }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!user) return

    const postsRef = collection(db, 'posts')
    const postsQuery = query(
      postsRef,
      where('uid', '==', user.uid),
      orderBy('createdAt', 'desc')
    )

    const unsubscribe = onSnapshot(
      postsQuery,
      snapshot => {
        const userPosts = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        setPosts(userPosts)
        setLoading(false)
      },
      snapshotError => {
        console.error(snapshotError)
        setError('Unable to load posts. Please refresh.')
        setLoading(false)
      }
    )

    return unsubscribe
  }, [user])

  async function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim() || !content.trim()) {
      setError('Please enter both a title and content for your post.')
      return
    }

    try {
      setSubmitting(true)
      setError('')
      await addDoc(collection(db, 'posts'), {
        uid: user.uid,
        author: user.email,
        title: title.trim(),
        content: content.trim(),
        createdAt: serverTimestamp()
      })
      setTitle('')
      setContent('')
    } catch (err) {
      console.error(err)
      setError('Unable to create post right now. Please try again later.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Welcome back</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Hi, {user.email}</h1>
            <p className="mt-2 text-slate-600">Create secure posts and manage your personal Firestore feed.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 shadow-sm">
            <p className="font-medium">Posts connected to your account</p>
            <p className="mt-1 text-3xl font-semibold text-slate-900">{posts.length}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Post title</span>
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                placeholder="Enter a title"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Post content</span>
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                className="mt-2 h-32 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                placeholder="Write your message here"
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {submitting ? 'Posting…' : 'Create post'}
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Your Feed</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">Recent posts</h2>
          </div>
          <p className="text-sm text-slate-600">Only posts created with your account are shown here.</p>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
            Loading posts...
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600 shadow-sm">
            You haven’t created any posts yet. Start with a new post above.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {posts.map(post => (
              <article key={post.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
                  <span>{post.author}</span>
                  <span>{formatDate(post.createdAt)}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{post.title}</h3>
                <p className="mt-3 text-slate-600 whitespace-pre-line">{post.content}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
