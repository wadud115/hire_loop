
'use client';

import { useState } from 'react';
import Link from 'next/link';

const pricingData = {
  seeker: [
    {
      name: 'Free',
      id: "seeker_free",
      price: 0,
      description: 'Perfect for starting your job search.',
      features: [
        'Browse & save up to 10 jobs',
        'Apply to 3 jobs per month',
        'Basic profile',
        'Email alerts',
      ],
    },
    {
      name: 'Pro',
        id: "seeker_pro",
      price: 19,
      popular: true,
      description: 'For serious job seekers.',
      features: [
        'Apply to 30 jobs per month',
        'Unlimited saved jobs',
        'Application tracking',
        'Salary insights',
      ],
    },
    {
      name: 'Premium',
        id: "seeker_Premium",
      price: 39,
      description: 'Everything you need to stand out.',
      features: [
        'Unlimited applications',
        'Everything in Pro',
        'Profile boost to recruiters',
        'Early access to new jobs',
        'Priority support',
      ],
    },
  ],

  recruiter: [
    {
      name: 'Free',
        id: "recruiter_free",
      price: 0,
      description: 'Perfect for your first hiring journey.',
      features: [
        'Up to 3 active job posts',
        'Basic applicant management',
        'Standard listing visibility',
        'Great for first-year hiring',
      ],
    },
    {
      name: 'Growth',
      id: "recruiter_growth",
      price: 49,
      popular: true,
      description: 'Grow your hiring process.',
      features: [
        'Up to 10 active job posts',
        'Applicant tracking',
        'Basic analytics',
        'Email support',
      ],
    },
    {
      name: 'Enterprise',
       id: "recruiter_enterprise",
      price: 149,
      description: 'Advanced tools for growing teams.',
      features: [
        'Up to 50 active job posts',
        'Advanced analytics dashboard',
        'Featured job listings',
        'Team collaboration',
        'Custom branding',
        'Priority support',
      ],
    },
  ],
};

const faqs = [
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      'You can manage your subscription and cancellation through your account billing settings. Check your subscription terms for renewal details.',
  },
  {
    question: 'Are payments refundable?',
    answer:
      'Refund eligibility depends on the applicable refund policy and payment terms. Please contact support for assistance.',
  },
  {
    question: 'Which payment methods are supported?',
    answer:
      'Available payment methods will be displayed during the checkout process.',
  },
  {
    question: 'Can I switch between plans?',
    answer:
      'You can choose another available plan from the pricing section. Any billing adjustments will depend on the applicable subscription terms.',
  },
];

export default function PricingPage() {
  const [role, setRole] = useState('seeker');
  const [openFaq, setOpenFaq] = useState(0);

  const plans = pricingData[role];

  return (
    <main className="min-h-screen bg-[#0b0f19] px-4 py-16 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
            Simple & Transparent Pricing
          </span>

          <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl">
            Choose the Right Plan for{' '}
            <span className="text-blue-500">Your Journey</span>
          </h1>

          <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
            Whether you are looking for your next opportunity or building
            your dream team, we have the right plan for you.
          </p>
        </div>

        {/* Role Switch */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-xl border border-gray-800 bg-gray-900 p-1.5">
            <button
              onClick={() => setRole('seeker')}
              className={`rounded-lg px-5 py-3 text-sm font-semibold transition sm:px-8 ${
                role === 'seeker'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Job Seeker
            </button>

            <button
              onClick={() => setRole('recruiter')}
              className={`rounded-lg px-5 py-3 text-sm font-semibold transition sm:px-8 ${
                role === 'recruiter'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Recruiter
            </button>
          </div>
        </div>

        {/* Role Description */}
        <div className="mt-8 text-center">
          <h2 className="text-2xl font-bold">
            {role === 'seeker'
              ? 'Plans for Job Seekers'
              : 'Plans for Recruiters'}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {role === 'seeker'
              ? 'Find opportunities and accelerate your career.'
              : 'Find talented people and grow your team.'}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? 'border-blue-500 bg-gradient-to-b from-blue-500/10 to-gray-900 shadow-xl shadow-blue-500/10'
                  : 'border-gray-800 bg-gray-900/70'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-6 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white">
                  MOST POPULAR
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold">{plan.name}</h3>

                <p className="mt-2 min-h-10 text-sm text-gray-400">
                  {plan.description}
                </p>

                <div className="mt-7 flex items-end gap-1">
                  <span className="text-4xl font-bold">
                    ${plan.price}
                  </span>
                  <span className="pb-1 text-sm text-gray-500">
                    {plan.price === 0 ? '/ forever' : '/ month'}
                  </span>
                </div>

                <div className="my-7 h-px bg-gray-800" />

                <p className="mb-5 text-sm font-semibold text-gray-300">
                  What is included:
                </p>

                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-gray-300"
                    >
                      <span className="mt-0.5 text-blue-400">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

            <form action="/api/checkout_sessions" method="POST">
  <input type="hidden" name="role" value={role} />
  <input type="hidden" name="plan_id" value={plan.id} />
  <input type="hidden" name="plan" value={plan.name.toLowerCase()} />

  <button
    type="submit"
    className={`mt-9 w-full rounded-xl py-3 text-center text-sm font-bold transition ${
      plan.popular
        ? 'bg-blue-600 text-white hover:bg-blue-500'
        : 'border border-gray-700 text-white hover:border-blue-500 hover:bg-blue-500/10'
    }`}
  >
    {plan.price === 0 ? 'Get Started Free' : 'Choose Plan'}
  </button>
</form>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 rounded-2xl border border-gray-800 bg-gradient-to-r from-blue-950/50 to-gray-900 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Not sure which plan is right for you?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-400">
            Start with our free plan and upgrade whenever you need
            more features.
          </p>

          
          <Link
            href="/auth/signup"
            className="mt-7 inline-block rounded-xl bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-500"
          >
            Get Started Today →
          </Link>
        </div>

        {/* FAQ */}
        <section className="mx-auto mt-24 max-w-3xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Everything you need to know about our pricing plans.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-semibold transition hover:text-blue-400 sm:text-base"
                >
                  {faq.question}

                  <span className="text-xl text-blue-400">
                    {openFaq === index ? '−' : '+'}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="border-t border-gray-800 px-5 py-4 text-sm leading-7 text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer Text */}
        <p className="mt-16 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} HireLoop. All rights reserved.
        </p>

      </div>
    </main>
  );
}
