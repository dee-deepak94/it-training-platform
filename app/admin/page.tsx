import CourseForm from "./CourseForm";
import type { Course } from "@prisma/client";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

import { prisma } from "../../lib/prisma";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  // Only allow admin
  if (!session || session.user?.email !== "admin@test.com") {
    redirect("/login");
  }

  const courses = await prisma.course.findMany();

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Admin Panel – Courses
        </h1>
        <CourseForm />

        {courses.length === 0 ? (
          <p className="text-gray-600">
            No courses found in database yet.
          </p>
        ) : (
          <div className="grid gap-4">
            {courses.map((course: Course) => (
              <div
                key={course.id}
                className="bg-white p-6 rounded-xl border"
              >
                <h3 className="font-semibold">{course.title}</h3>
                <p className="text-sm text-gray-600">
                  {course.description}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Duration: {course.duration}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
