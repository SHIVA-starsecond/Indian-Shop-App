import { Wrench } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 flex items-center justify-center px-5 py-12">
      <section
        aria-labelledby="maintenance-heading"
        className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 border border-amber-200/70">
          <Wrench className="h-7 w-7" aria-hidden="true" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
          Scheduled Notice
        </p>

        <h1
          id="maintenance-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-stone-900"
        >
          Website temporarily unavailable for maintenance
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-stone-600">
          We&apos;re updating our storefront right now to serve you better. Please check back shortly.
        </p>

        <div className="mt-6 border-t border-stone-100 pt-4 text-xs text-stone-400">
          Thank you for your patience.
        </div>
      </section>
    </main>
  );
}
