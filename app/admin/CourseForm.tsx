"use client";

import { useState } from "react";

export default function CourseForm() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    await fetch("/api/courses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        slug,
        description,
        duration,
      }),
    });

    setTitle("");
    setSlug("");
    setDescription("");
    setDuration("");
    setLoading(false);

    window.location.reload(); // simple refresh
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl border mb-10"
    >
      <h2 className="text-xl font-semibold mb-4">Add New Course</h2>

      <input
        placeholder="Course Title"
        className="w-full mb-3 px-4 py-2 border rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Slug (e.g. full-stack-development)"
        className="w-full mb-3 px-4 py-2 border rounded"
        value={slug}
        onChange={(e) => {
  const value = e.target.value
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
  setSlug(value);
}}

      />

      <textarea
        placeholder="Description"
        className="w-full mb-3 px-4 py-2 border rounded"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        placeholder="Duration (e.g. 6 Months)"
        className="w-full mb-4 px-4 py-2 border rounded"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <button
        disabled={loading}
        className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
      >
        {loading ? "Adding..." : "Add Course"}
      </button>
    </form>
  );
}
