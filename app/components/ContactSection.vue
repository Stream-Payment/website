<script setup lang="ts">
import { contactTopics } from "~/utils/site";
</script>

<template>
  <section class="relative overflow-hidden">
    <div
      class="hero-glow pointer-events-none absolute inset-0 -z-10"
      aria-hidden="true"
    />
    <div
      class="hero-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]"
      aria-hidden="true"
    />

    <div
      class="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-14 sm:pt-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-x-16 lg:gap-y-10 lg:pb-24 lg:pt-24"
    >
      <div class="lg:col-start-1 lg:row-start-1">
        <p
          class="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600"
        >
          Contact sales
        </p>
        <h1
          class="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-balance text-slate-900 sm:text-5xl"
        >
          Talk to the Stream team.
        </h1>
        <p class="mt-5 text-lg leading-8 text-slate-600">
          Tell us what you’re building and where payments fit. We’ll help you
          choose the right setup — hosted checkout, recurring billing, or
          payouts.
        </p>
      </div>

      <div class="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <ContactForm />
      </div>

      <div class="lg:col-start-1 lg:row-start-2">
        <h2
          class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
        >
          What we can help with
        </h2>
        <ul class="mt-4 divide-y divide-slate-200 border-t border-slate-200">
          <li
            v-for="topic in contactTopics"
            :key="topic"
            class="flex items-start gap-2.5 py-3 text-sm leading-6 text-slate-600"
          >
            <span
              class="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand-600"
              aria-hidden="true"
            />
            {{ topic }}
          </li>
        </ul>

        <p class="mt-6 text-sm leading-6 text-slate-600">
          Already building? Read the
          <NuxtLink
            to="/#developers"
            class="font-medium text-brand-600 hover:text-brand-700"
          >integration guide</NuxtLink>.
        </p>
      </div>
    </div>
  </section>
</template>
