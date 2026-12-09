<script setup lang="ts">
import { nextTick, reactive, ref } from "vue";

type FormStatus = "idle" | "submitting" | "success";

type ContactResponse = {
  ok?: boolean;
  message?: string;
  errors?: Record<string, string>;
};

const form = reactive({
  name: "",
  email: "",
  company: "",
  message: "",
  _gotcha: "",
});

const status = ref<FormStatus>("idle");
const formError = ref("");
const fieldErrors = reactive<Record<string, string>>({});
const submittedEmail = ref("");
const successPanel = ref<HTMLElement | null>(null);

function inputClasses(hasError: boolean) {
  return [
    "h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50",
    hasError ? "border-red-400" : "border-slate-300",
  ];
}

function textareaClasses(hasError: boolean) {
  return [
    "min-h-36 w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50",
    hasError ? "border-red-400" : "border-slate-300",
  ];
}

async function handleSubmit() {
  if (status.value === "submitting") {
    return;
  }

  status.value = "submitting";
  formError.value = "";
  for (const key of Object.keys(fieldErrors)) {
    delete fieldErrors[key];
  }

  try {
    await $fetch<ContactResponse>("/api/contact", {
      method: "POST",
      body: { ...form },
    });
    submittedEmail.value = form.email;
    status.value = "success";
    await nextTick();
    successPanel.value?.focus();
  } catch (error) {
    const response = (error as { data?: ContactResponse }).data;
    if (response?.errors) {
      Object.assign(fieldErrors, response.errors);
    }
    formError.value =
      response?.message ??
      "We couldn’t send your message. Please try again.";
    status.value = "idle";
  }
}
</script>

<template>
  <div
    class="rounded-lg border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-8"
  >
    <template v-if="status === 'success'">
      <div
        ref="successPanel"
        role="status"
        aria-live="polite"
        tabindex="-1"
        class="py-8 text-center"
      >
        <span
          class="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
        >
          <svg
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12.5 4.5 4.5L19 7" />
          </svg>
        </span>
        <h2 class="mt-5 text-lg font-semibold text-slate-900">
          Thanks — message received.
        </h2>
        <p class="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-600">
          We’ll reply to
          <span class="font-medium text-slate-900">{{ submittedEmail }}</span>
          soon.
        </p>
      </div>
    </template>

    <template v-else>
      <h2 class="text-lg font-semibold text-slate-900">Send us a message</h2>
      <p class="mt-1.5 text-sm leading-6 text-slate-600">
        Fields marked <span aria-hidden="true">*</span> are required.
      </p>

      <p
        v-if="formError"
        role="alert"
        class="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
      >
        {{ formError }}
      </p>

      <form
        class="mt-6 grid gap-5 sm:grid-cols-2"
        @submit.prevent="handleSubmit"
      >
        <div class="hidden" aria-hidden="true">
          <label for="contact-gotcha">Leave this field empty</label>
          <input
            id="contact-gotcha"
            v-model="form._gotcha"
            type="text"
            name="_gotcha"
            tabindex="-1"
            autocomplete="off"
          />
        </div>

        <div>
          <label
            for="contact-name"
            class="block text-sm font-medium text-slate-900"
          >
            Name <span class="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            v-model="form.name"
            type="text"
            name="name"
            autocomplete="name"
            required
            :aria-invalid="Boolean(fieldErrors.name)"
            :aria-describedby="
              fieldErrors.name ? 'contact-name-error' : undefined
            "
            :class="[inputClasses(Boolean(fieldErrors.name)), 'mt-1.5']"
            :disabled="status === 'submitting'"
          />
          <p
            v-if="fieldErrors.name"
            id="contact-name-error"
            class="mt-1.5 text-sm text-red-600"
          >
            {{ fieldErrors.name }}
          </p>
        </div>

        <div>
          <label
            for="contact-email"
            class="block text-sm font-medium text-slate-900"
          >
            Email <span class="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            v-model="form.email"
            type="email"
            name="email"
            autocomplete="email"
            inputmode="email"
            required
            :aria-invalid="Boolean(fieldErrors.email)"
            :aria-describedby="
              fieldErrors.email ? 'contact-email-error' : undefined
            "
            :class="[inputClasses(Boolean(fieldErrors.email)), 'mt-1.5']"
            :disabled="status === 'submitting'"
          />
          <p
            v-if="fieldErrors.email"
            id="contact-email-error"
            class="mt-1.5 text-sm text-red-600"
          >
            {{ fieldErrors.email }}
          </p>
        </div>

        <div class="sm:col-span-2">
          <label
            for="contact-company"
            class="block text-sm font-medium text-slate-900"
          >
            Company
            <span class="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="contact-company"
            v-model="form.company"
            type="text"
            name="company"
            autocomplete="organization"
            :aria-invalid="Boolean(fieldErrors.company)"
            :aria-describedby="
              fieldErrors.company ? 'contact-company-error' : undefined
            "
            :class="[inputClasses(Boolean(fieldErrors.company)), 'mt-1.5']"
            :disabled="status === 'submitting'"
          />
          <p
            v-if="fieldErrors.company"
            id="contact-company-error"
            class="mt-1.5 text-sm text-red-600"
          >
            {{ fieldErrors.company }}
          </p>
        </div>

        <div class="sm:col-span-2">
          <label
            for="contact-message"
            class="block text-sm font-medium text-slate-900"
          >
            How can we help?
            <span class="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            v-model="form.message"
            name="message"
            required
            placeholder="Tell us about your business and what you want to take payments for."
            :aria-invalid="Boolean(fieldErrors.message)"
            :aria-describedby="
              fieldErrors.message ? 'contact-message-error' : undefined
            "
            :class="[textareaClasses(Boolean(fieldErrors.message)), 'mt-1.5']"
            :disabled="status === 'submitting'"
          />
          <p
            v-if="fieldErrors.message"
            id="contact-message-error"
            class="mt-1.5 text-sm text-red-600"
          >
            {{ fieldErrors.message }}
          </p>
        </div>

        <div
          class="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between"
        >
          <button
            type="submit"
            :disabled="status === 'submitting'"
            class="inline-flex h-11 items-center justify-center rounded-lg bg-brand-600 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ status === "submitting" ? "Sending…" : "Send message" }}
          </button>
          <p class="text-xs leading-5 text-slate-500">
            We’ll only use these details to reply to your enquiry.
          </p>
        </div>
      </form>
    </template>
  </div>
</template>
