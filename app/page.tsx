export default function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-6 py-28 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Build Your Career in <span className="text-indigo-600">IT & Software</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Industry-ready IT training programs designed for students and professionals.
            Learn real-world skills, work on projects, and get job-ready.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition">
              Explore Courses
            </button>
            <button className="border border-gray-300 px-8 py-4 rounded-lg text-sm font-semibold hover:border-gray-400 transition">
              Talk to Advisor
            </button>
          </div>
        </div>
      </section>

      {/* TRUST / STATS SECTION */}
      <section className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-3xl font-bold text-indigo-600">10K+</h3>
            <p className="mt-2 text-sm text-gray-600">Students Trained</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-indigo-600">85%</h3>
            <p className="mt-2 text-sm text-gray-600">Placement Support</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-indigo-600">50+</h3>
            <p className="mt-2 text-sm text-gray-600">Hiring Partners</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-indigo-600">100+</h3>
            <p className="mt-2 text-sm text-gray-600">Industry Mentors</p>
          </div>
        </div>
      </section>
     {/* COURSES SECTION */}
<section className="bg-gray-50">
  <div className="max-w-7xl mx-auto px-6 py-24">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-gray-900">
        Our Training Programs
      </h2>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        Choose from industry-aligned programs designed to make you job-ready.
      </p>
    </div>

    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      
      {/* CARD */}
      <div className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          Full Stack Development
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Learn frontend, backend, databases, and real-world project development.
        </p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-sm text-gray-500">⏱ 6 Months</span>
          <button className="text-indigo-600 font-semibold text-sm group-hover:underline">
            View Program →
          </button>
        </div>
      </div>

      <div className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          Data Science & AI
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Master Python, machine learning, analytics, and AI fundamentals.
        </p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-sm text-gray-500">⏱ 6 Months</span>
          <button className="text-indigo-600 font-semibold text-sm group-hover:underline">
            View Program →
          </button>
        </div>
      </div>

      <div className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          Cloud & DevOps
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          AWS, Docker, Kubernetes, CI/CD pipelines, and cloud infrastructure.
        </p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-sm text-gray-500">⏱ 4 Months</span>
          <button className="text-indigo-600 font-semibold text-sm group-hover:underline">
            View Program →
          </button>
        </div>
      </div>

      <div className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          Cyber Security
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Ethical hacking, penetration testing, and security operations.
        </p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-sm text-gray-500">⏱ 4 Months</span>
          <button className="text-indigo-600 font-semibold text-sm group-hover:underline">
            View Program →
          </button>
        </div>
      </div>

    </div>
  </div>
</section>
{/* WHY CHOOSE US */}
<section className="bg-white">
  <div className="max-w-7xl mx-auto px-6 py-24">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-gray-900">
        Why Choose ITAcademy?
      </h2>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        We focus on practical learning, real projects, and career outcomes.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      <div className="p-6 rounded-2xl border border-gray-200 text-center">
        <div className="text-3xl mb-4">💼</div>
        <h3 className="font-semibold mb-2">Job-Focused Training</h3>
        <p className="text-sm text-gray-600">
          Curriculum designed with industry hiring needs in mind.
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-gray-200 text-center">
        <div className="text-3xl mb-4">🧑‍🏫</div>
        <h3 className="font-semibold mb-2">Industry Mentors</h3>
        <p className="text-sm text-gray-600">
          Learn directly from professionals working in top companies.
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-gray-200 text-center">
        <div className="text-3xl mb-4">🛠️</div>
        <h3 className="font-semibold mb-2">Hands-on Projects</h3>
        <p className="text-sm text-gray-600">
          Build real-world projects to strengthen your portfolio.
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-gray-200 text-center">
        <div className="text-3xl mb-4">🎓</div>
        <h3 className="font-semibold mb-2">Certification</h3>
        <p className="text-sm text-gray-600">
          Receive industry-recognized certificates after completion.
        </p>
      </div>
    </div>
  </div>
</section>


    </main>
  );
}
