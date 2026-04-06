const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for personal use and getting started.",
    features: [
      "50 notes",
      "5 MB storage",
      "Basic text editor",
      "Mobile & web access",
      "Community support",
    ],
    notIncluded: [
      "Advanced search",
      "Cloud sync",
      "Collaboration",
      "Priority support",
    ],
    cta: "Get Started Free",
    popular: false,
    ctaStyle: "btn-secondary",
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "For power users who need more space and features.",
    features: [
      "Unlimited notes",
      "10 GB storage",
      "Rich text + Markdown editor",
      "Cloud sync across devices",
      "Advanced search",
      "Note templates",
      "Version history",
      "Priority support",
    ],
    notIncluded: [],
    cta: "Start 14-day Trial",
    popular: true,
    ctaStyle: "btn-primary",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For teams and organizations with advanced needs.",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Team collaboration",
      "Admin dashboard",
      "SSO / SAML",
      "Custom integrations",
      "SLA guarantee",
      "Dedicated account manager",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    popular: false,
    ctaStyle: "btn-secondary",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary-50 text-primary-700 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Pricing
          </span>
          <h2 className="section-heading">Simple, Transparent Pricing</h2>
          <p className="section-subheading">
            Choose the plan that works best for you. Upgrade or downgrade at any
            time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 ${
                plan.popular
                  ? "bg-primary-600 text-white shadow-2xl shadow-primary-500/25 scale-105"
                  : "bg-white border border-gray-200 hover:border-primary-300 hover:shadow-xl"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    ⭐ Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`text-xl font-bold mb-1 ${plan.popular ? "text-white" : "text-gray-900"}`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${plan.popular ? "text-primary-200" : "text-gray-500"}`}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span
                    className={`text-4xl font-extrabold ${plan.popular ? "text-white" : "text-gray-900"}`}
                  >
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span
                      className={`text-sm mb-1 ${plan.popular ? "text-primary-200" : "text-gray-500"}`}
                    >
                      /{plan.period}
                    </span>
                  )}
                </div>
                {plan.price === "Custom" && (
                  <span
                    className={`text-sm ${plan.popular ? "text-primary-200" : "text-gray-500"}`}
                  >
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? "text-primary-200" : "text-primary-600"}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span
                      className={`text-sm ${plan.popular ? "text-primary-100" : "text-gray-600"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
                {plan.notIncluded.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 opacity-40">
                    <svg
                      className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                    <span className="text-sm text-gray-400">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`block text-center font-semibold py-3 px-6 rounded-xl transition-all duration-200 ${
                  plan.popular
                    ? "bg-white text-primary-600 hover:bg-primary-50 shadow-lg"
                    : plan.name === "Free"
                      ? "border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white"
                      : "border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          All plans include a 14-day free trial. No credit card required. Cancel
          anytime.
        </p>
      </div>
    </section>
  );
}
