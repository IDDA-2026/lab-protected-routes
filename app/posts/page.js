"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import PostsContent from "@/components/PostsContent";

export default function PostsPage() {
  return (
    <ProtectedRoute>
      <PostsContent />
    </ProtectedRoute>
  );
}
