"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);
  
  
  const { user, isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
   
    if (authLoading || !isAuthenticated) return;

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data.slice(0, 12)))
      .catch((err) => console.error("Error fetching posts:", err))
      .finally(() => setPostsLoading(false));
  }, [authLoading, isAuthenticated]); 

  const handleDelete = (postId) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-900">Posts</h1>
        <p className="mt-1 text-slate-600">The latest from the team feed.</p>

        {/* Postların yüklənmə spinnerini yalnız qorunan div-in daxilinə alırıq */}
        {postsLoading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
          </div>
        ) : (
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

                {}
                {user?.role === "ADMIN" && (
                  <div className="mt-4 flex justify-end border-t border-slate-100 pt-3">
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}