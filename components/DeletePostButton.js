"use client";

export default function DeletePostButton({ onDelete }) {
  return (
    <button
      onClick={onDelete}
      className="mt-4 self-start rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
    >
      Delete
    </button>
  );
}
