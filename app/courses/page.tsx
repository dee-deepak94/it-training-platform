import type { Course } from "@prisma/client";

import { prisma } from "../../lib/prisma";

// const courses = [
//   {
//     title: "Full Stack Development",
//     description:
//       "Learn frontend, backend, databases, and build real-world applications.",
//     duration: "6 Months",
//     slug: "full-stack-development",
//   },
//   {
//     title: "Data Science & AI",
//     description:
//       "Master Python, machine learning, data analysis, and AI fundamentals.",
//     duration: "6 Months",
//     slug: "data-science-ai",
//   },
//   {
//     title: "Cloud & DevOps",
//     description:
//       "Learn AWS, Docker, Kubernetes, and modern DevOps practices.",
//     duration: "4 Months",
//     slug: "cloud-devops",
//   },
//   {
//     title: "Cyber Security",
//     description:
//       "Understand ethical hacking, penetration testing, and security tools.",
//     duration: "4 Months",
//     slug: "cyber-security",
//   },
// ];

import Link from "next/link";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">
          Our Training Programs
        </h1>
        <p className="text-gray-600 text-center mb-12">
          Choose from industry-aligned programs designed to make you job-ready.
        </p>

        {courses.length === 0 ? (
          <p className="text-center text-gray-500">
            No courses available yet.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           {courses.map((course: Course) => (

              <div
                key={course.id}
                className="bg-white p-6 rounded-xl border hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {course.description}
                </p>
                <p className="text-xs text-gray-500 mb-4">
                  Duration: {course.duration}
                </p>

                <Link
  href={`/courses/${course.slug}`}
  className="inline-block text-indigo-600 font-medium text-sm hover:underline"
>
  View Program →
</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

