"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Spinner from "@/components/Spinner";

// The feed lives in its own component so that it only mounts once ProtectedRoute
// has decided the user is allowed in. If the fetch lived in the exported page,
// it would fire even for a logged out visitor on their way to /login.
function PostsFeed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const isAdmin = user.role === "ADMIN";

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data.slice(0, 12)))
      .finally(() => setLoading(false));
  }, []);

  // jsonplaceholder only pretends to delete, so we drop the post from local
  // state and do not bother calling DELETE.
  function handleDelete(id) {
    setPosts((current) => current.filter((post) => post.id !== id));
  }

  if (loading) return <Spinner label="Loading posts" />;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Posts</h1>
      <p className="mt-1 text-slate-600">The latest from the team feed.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="font-semibold capitalize text-slate-900">
              {post.title}
            </h2>
            <p className="mt-2 flex-1 text-sm text-slate-600">{post.body}</p>

            {isAdmin && (
              <button
                type="button"
                onClick={() => handleDelete(post.id)}
                className="mt-4 self-start rounded-lg border border-red-200 bg-red-50 px-3 py-1.5
                           text-sm font-medium text-red-700 transition-colors
                           hover:border-red-300 hover:bg-red-100"
              >
                Delete
              </button>
            )}
          </article>
        ))}
      </div>

      {posts.length === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
          Nothing left. You deleted every post.
        </p>
      )}
    </div>
  );
}

export default function PostsPage() {
  return (
    <ProtectedRoute>
      <PostsFeed />
    </ProtectedRoute>
  );
}
