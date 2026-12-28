
import { stripe } from '@/lib/stripe';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createSubscriptions } from '@/lib/actions/subscriptions';

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    throw new Error('Please provide a valid session_id');
  }

const {
  status,
  metadata,
  customer_details,
  payment_status
} = await stripe.checkout.sessions.retrieve(session_id, {
  expand: ['line_items', 'payment_intent'],
});

const customerEmail = customer_details?.email;

  if (status === 'open') {
    return redirect('/pricing');
  }


 const subsInfo = {
  email: customerEmail,
  planId: metadata.planId
};

console.log("Subscription Info:", subsInfo);

const result = await createSubscriptions(subsInfo);

console.log("Result:", result);

  if (status === 'complete' && payment_status === 'paid') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0f19] px-4 py-8 text-white">
        <div className="w-full max-w-md">

          <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-xl">

            {/* Header */}
            <div className="bg-gradient-to-br from-emerald-500/15 to-blue-500/10 px-6 py-7 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="h-7 w-7 text-emerald-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12 4 4L19 6"
                  />
                </svg>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Payment Successful
              </div>

              <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                Thank You!
              </h1>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Your payment has been completed successfully.
                Welcome to HireLoop!
              </p>
            </div>

            {/* Payment Details */}
            <div className="px-5 py-5">

              <div className="rounded-xl border border-gray-800 bg-gray-950/60 p-4">

                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <span className="text-sm text-gray-400">
                    Payment Status
                  </span>
                  <span className="text-sm font-semibold text-emerald-400">
                    Paid ✓
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3 pt-3">
                  <span className="text-sm text-gray-400">
                    Email Address
                  </span>
                  <span className="max-w-[65%] break-all text-right text-sm font-medium text-white">
                    {customerEmail?.email || 'Not available'}
                  </span>
                </div>

              </div>

              <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                A payment confirmation email will be sent to your registered
                email address.
              </p>

              {/* Buttons */}
              <div className="mt-5 flex flex-col gap-2.5">

                <Link
                  href="/dashboard"
                  className="rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-500"
                >
                  Go to Dashboard →
                </Link>

                <Link
                  href="/"
                  className="rounded-lg border border-gray-700 px-5 py-3 text-center text-sm font-semibold text-gray-300 transition hover:border-gray-500 hover:text-white"
                >
                  Back to Home
                </Link>

              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-gray-600">
            © {new Date().getFullYear()} HireLoop. All rights reserved.
          </p>

        </div>
      </main>
    );
  }

  return redirect('/plans');
}
