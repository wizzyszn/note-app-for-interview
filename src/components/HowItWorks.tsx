const steps = [
  {
    number: "01",
    title: "Create",
    description:
      "Start a new note in seconds. Type freely or use templates to structure your thoughts exactly how you want.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 4v16m8-8H4"
        />
      </svg>
    ),
    illustration: (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 w-full max-w-xs mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="space-y-2">
          <div className="h-3 bg-gray-900 rounded w-2/3"></div>
          <div className="h-2 bg-gray-200 rounded w-full"></div>
          <div className="h-2 bg-gray-200 rounded w-4/5"></div>
          <div className="h-2 bg-primary-200 rounded w-3/5 mt-3"></div>
        </div>
        <div className="mt-4 flex gap-2">
          <div className="h-6 w-16 bg-primary-100 rounded-lg"></div>
          <div className="h-6 w-16 bg-green-100 rounded-lg"></div>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Organize",
    description:
      "Tag, categorize, and connect your notes. Build a personal knowledge base that grows with you.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 10h16M4 14h16M4 18h16"
        />
      </svg>
    ),
    illustration: (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 w-full max-w-xs mx-auto">
        <div className="space-y-2">
          {[
            { label: "📁 Work", active: true },
            { label: "  📄 Meeting Notes", active: false },
            { label: "  📄 Project Plan", active: false },
            { label: "📁 Personal", active: false },
            { label: "  📄 Ideas", active: false },
          ].map((item, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs ${item.active ? "bg-primary-50 text-primary-700 font-semibold" : "text-gray-600"}`}
            >
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "Access Anywhere",
    description:
      "Your notes sync instantly across web, iOS, and Android. Access your knowledge from any device, any time.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    illustration: (
      <div className="flex justify-center gap-3">
        {/* Desktop */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-2 w-20">
          <div className="bg-gray-100 rounded-lg w-full h-12 flex items-center justify-center">
            <div className="space-y-1">
              <div className="h-1 bg-gray-400 rounded w-10"></div>
              <div className="h-1 bg-gray-300 rounded w-8"></div>
            </div>
          </div>
          <div className="h-1.5 bg-gray-200 rounded-full mx-auto mt-1 w-8"></div>
          <div className="h-1.5 bg-gray-200 rounded-full mx-auto mt-0.5 w-12"></div>
        </div>
        {/* Tablet */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 w-14">
          <div className="bg-gray-100 rounded-lg w-full h-16 flex items-center justify-center">
            <div className="space-y-1">
              <div className="h-1 bg-gray-400 rounded w-8"></div>
              <div className="h-1 bg-gray-300 rounded w-6"></div>
            </div>
          </div>
        </div>
        {/* Phone */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-1 w-10">
          <div className="bg-gray-100 rounded-lg w-full h-16 flex items-center justify-center">
            <div className="space-y-1">
              <div className="h-1 bg-gray-400 rounded w-6"></div>
              <div className="h-1 bg-gray-300 rounded w-5"></div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-white/10 text-primary-300 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center">
            Start in 3 Simple Steps
          </h2>
          <p className="mt-4 text-lg text-gray-300 text-center max-w-2xl mx-auto">
            Getting started with Noteit takes less than a minute. No setup, no
            complexity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary-500 to-transparent"></div>
              )}

              <div className="relative z-10">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-600 text-white font-bold text-lg mb-4 shadow-lg shadow-primary-900/50">
                  <div className="text-primary-200 text-xs font-semibold absolute -top-2 -right-2 bg-primary-800 rounded-full w-6 h-6 flex items-center justify-center border-2 border-primary-700">
                    {step.number.slice(-1)}
                  </div>
                  {step.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-300 leading-relaxed mb-6 text-sm">
                  {step.description}
                </p>

                {/* Illustration */}
                <div className="mt-4">{step.illustration}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
