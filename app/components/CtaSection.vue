<template>
  <section id="get-started" class="relative overflow-hidden bg-brand-600">
    <div class="cta-glow pointer-events-none absolute inset-0" aria-hidden="true" />

    <div class="relative mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
      <p
        class="text-xs font-semibold uppercase tracking-[0.18em] text-brand-50/80"
      >
        Contact sales
      </p>
      <h2
        class="mt-3 text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl"
      >
        Ready to get paid?
      </h2>
      <p class="mx-auto mt-4 max-w-xl text-base leading-7 text-brand-50">
        Tell us about your business and we’ll help you get set up. No separate
        gateway setup, no billing engine to build.
      </p>

      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <NuxtLink
          to="/contact"
          class="inline-flex h-11 items-center justify-center rounded-lg bg-white px-5 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline-white"
        >
          Contact Sales
        </NuxtLink>
        <a
          href="#developers"
          class="inline-flex h-11 items-center justify-center rounded-lg border border-white/40 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-white"
        >
          Read the integration guide
        </a>
      </div>

      <p class="mt-6 text-xs text-brand-50/80">
        Recurring billing and payouts included.
      </p>
    </div>
  </section>
</template>
