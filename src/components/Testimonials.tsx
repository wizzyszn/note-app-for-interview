const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager at Stripe",
    avatar: "SJ",
    avatarColor: "bg-pink-500",
    quote:
      "Noteit has completely transformed how I manage my work. The search is lightning fast and I can find any note from years ago in seconds. It's become indispensable.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Software Engineer at Airbnb",
    avatar: "MC",
    avatarColor: "bg-blue-500",
    quote:
      "I've tried every note-taking app out there. Noteit is the first one that actually fits my workflow. The code blocks and markdown support are exactly what I needed.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Freelance Designer",
    avatar: "ER",
    avatarColor: "bg-purple-500",
    quote:
      "The organization features are incredible. I keep all my client briefs, mood boards, and project notes in one place. My productivity has gone up significantly.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "PhD Student at MIT",
    avatar: "DP",
    avatarColor: "bg-green-500",
    quote:
      "Perfect for research. I can link notes together, create hierarchies for my studies, and the offline mode means I can work anywhere without worrying about connectivity.",
    rating: 5,
  },
  {
    name: "Aisha Williams",
    role: "Startup Founder",
    avatar: "AW",
    avatarColor: "bg-orange-500",
    quote:
      "We use Noteit for the whole team. The collaboration features let us share strategy docs and meeting notes seamlessly. It's our team's second brain.",
    rating: 5,
  },
  {
    name: "Tom Fletcher",
    role: "Content Creator",
    avatar: "TF",
    avatarColor: "bg-red-500",
    quote:
      "I write all my scripts and content ideas in Noteit. The templates save me hours every week and the mobile app is just as good as the desktop version.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary-50 text-primary-700 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="section-heading">Loved by Thousands of Users</h2>
          <p className="section-subheading">
            See what our users are saying about how Noteit has changed their
            workflows.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all duration-300 hover:-translate-y-0.5"
            >
              {/* Rating stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 text-sm leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 ${testimonial.avatarColor} rounded-full flex items-center justify-center text-white font-semibold text-sm`}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "50K+", label: "Active Users" },
            { value: "4.9★", label: "Average Rating" },
            { value: "2M+", label: "Notes Created" },
            { value: "99.9%", label: "Uptime SLA" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl lg:text-4xl font-extrabold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
