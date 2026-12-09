// Contact form intake. Validates the payload, drops honeypot hits, then
// forwards the submission to Formspree. Keeping this server-side means the
// browser never talks to Formspree directly and the endpoint can change
// without a client release.

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  message?: unknown;
  _gotcha?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const limits = {
  name: 100,
  email: 254,
  company: 120,
  message: 4_000,
} as const;

export default defineEventHandler(async (event) => {
  const { formspreeEndpoint } = useRuntimeConfig(event);
  const body = await readBody<ContactPayload>(event).catch(() => null);

  if (!body || typeof body !== "object") {
    setResponseStatus(event, 400);
    return { ok: false, message: "Invalid request." };
  }

  // Formspree's built-in honeypot. Humans never see it; bots fill it in.
  if (typeof body._gotcha === "string" && body._gotcha.trim().length > 0) {
    return { ok: true };
  }

  const name = stringField(body.name);
  const email = stringField(body.email);
  const company = stringField(body.company);
  const message = stringField(body.message);

  const errors: Record<string, string> = {};

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length > limits.name) {
    errors.name = `Please keep your name under ${limits.name} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > limits.email || !emailPattern.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (company.length > limits.company) {
    errors.company = `Please keep your company name under ${limits.company} characters.`;
  }

  if (message.length < 10) {
    errors.message = "Please tell us a little more about what you need.";
  } else if (message.length > limits.message) {
    errors.message = `Please keep your message under ${limits.message} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    setResponseStatus(event, 422);
    return {
      ok: false,
      message: "Please check the highlighted fields and try again.",
      errors,
    };
  }

  try {
    await $fetch(String(formspreeEndpoint), {
      method: "POST",
      headers: { Accept: "application/json" },
      body: {
        name,
        email,
        message,
        ...(company ? { company } : {}),
        _subject: `New enquiry from ${name}`,
      },
    });
  } catch (error) {
    const formspreeErrors = (
      error as { data?: { errors?: Array<{ field?: string; message?: string }> } }
    ).data?.errors;

    if (Array.isArray(formspreeErrors) && formspreeErrors.length > 0) {
      const fieldErrors: Record<string, string> = {};
      for (const item of formspreeErrors) {
        if (item.field) {
          fieldErrors[item.field] = item.message ?? "Please check this field.";
        }
      }
      if (Object.keys(fieldErrors).length > 0) {
        setResponseStatus(event, 422);
        return {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: fieldErrors,
        };
      }
    }

    console.error("Contact form submission failed", error);
    setResponseStatus(event, 502);
    return {
      ok: false,
      message: "We couldn’t send your message right now. Please try again.",
    };
  }

  return { ok: true };
});

function stringField(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}
