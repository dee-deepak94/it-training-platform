import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface CoursePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;

  const course = await prisma.course.findUnique({
    where: {
      slug,
    },
  });

  if (!course) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl border">
        <h1 className="text-3xl font-bold mb-4">
          {course.title}
        </h1>

        <p className="text-gray-600 mb-6">
          {course.description}
        </p>

        <p className="text-sm text-gray-500">
          Duration: {course.duration}
        </p>
      </div>
    </main>
  );
}
