// export const dynamic = "force-dynamic";

// import { NextResponse } from "next/server";
// import { prisma } from "../../../lib/prisma";

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();

//     const { title, slug, description, duration } = body;

//     if (!title || !slug || !description || !duration) {
//       return NextResponse.json(
//         { error: "All fields are required" },
//         { status: 400 }
//       );
//     }

//     const course = await prisma.course.create({
//       data: {
//         title,
//         slug,
//         description,
//         duration,
//       },
//     });

//     return NextResponse.json(course);
//   } catch (error) {
//     return NextResponse.json(
//       { error: "Failed to create course" },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic"; // 🔥 REQUIRED

export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(courses);
  } catch (error) {
    console.error("API /courses error:", error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}
