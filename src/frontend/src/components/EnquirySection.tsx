import { CustomerType, MealPreference, MealSlot } from "@/backend";
import { useSubmitEnquiry } from "@/hooks/useQueries";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { type FormEvent, useState } from "react";

interface FormState {
  name: string;
  phone: string;
  email: string;
  area: string;
  customerType: CustomerType;
  mealPreference: MealPreference;
  mealSlot: MealSlot;
  message: string;
}

const EMPTY: FormState = {
  name: "",
  phone: "",
  email: "",
  area: "",
  customerType: CustomerType.workingProfessional,
  mealPreference: MealPreference.veg,
  mealSlot: MealSlot.both,
  message: "",
};

type Errors = Partial<Record<"name" | "phone" | "email" | "area", string>>;

const inputClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-smooth focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";

const CUSTOMER_TYPES: { value: CustomerType; label: string }[] = [
  { value: CustomerType.student, label: "Student" },
  { value: CustomerType.workingProfessional, label: "Working professional" },
  { value: CustomerType.other, label: "Other" },
];

const MEAL_SLOTS: { value: MealSlot; label: string }[] = [
  { value: MealSlot.lunch, label: "Lunch" },
  { value: MealSlot.dinner, label: "Dinner" },
  { value: MealSlot.both, label: "Both" },
];

// Placeholder until the real business WhatsApp number is supplied.
const WHATSAPP_LINK = `https://wa.me/?text=${encodeURIComponent(
  "Hi Annapatram! I'd like to enquire about your tiffin service.",
)}`;

export function EnquirySection() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitEnquiry();

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (form.name.trim() === "") next.name = "Please tell us your name.";

    const phone = form.phone.trim();
    if (phone === "") {
      next.phone = "A mobile number helps us reach you.";
    } else if (!/^[+]?[\d\s-]{10,15}$/.test(phone)) {
      next.phone = "Enter a valid mobile number (10–15 digits).";
    }

    const email = form.email.trim();
    if (email === "") {
      next.email = "An email keeps you posted on meal updates.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "That email doesn't look right.";
    }

    if (form.area.trim() === "")
      next.area = "Which locality or area are you in?";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);
    if (!validate()) return;
    const captured = { ...form };
    setForm(EMPTY);
    mutation.mutate(captured, {
      onSuccess: () => setSubmitted(true),
      onError: () =>
        setForm((current) => (current.name === "" ? captured : current)),
    });
  };

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      data-ocid="enquiry.section"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-28">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">
            Start your tiffin
          </span>
          <h2
            id="enquire-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl"
          >
            Your Everyday Meal Journey Starts Here.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Share a few details and we&apos;ll get back to you with the plan,
            timings and pricing for your area.
          </p>

          <p
            data-ocid="enquiry.offer_line"
            className="mt-5 flex items-start gap-2.5 rounded-2xl border border-accent/50 bg-accent/15 px-4 py-3 text-sm font-semibold leading-snug text-accent-foreground md:text-base"
          >
            <Sparkles
              className="mt-0.5 size-4 shrink-0 md:size-5"
              aria-hidden="true"
            />
            <span>
              Your first tiffin is on us — a free trial meal to taste the
              difference before you commit.
            </span>
          </p>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-subtle">
            <img
              src="/assets/generated/mascot-dabbu.dim_900x900.png"
              alt="Dabbu the tiffin mascot"
              className="size-16 shrink-0 rounded-xl object-cover"
            />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Dabbu says:</span>{" "}
              &ldquo;Fill this in and I&apos;ll make sure your first tiffin is a
              warm one!&rdquo;
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-subtle">
            <p className="text-sm font-semibold text-foreground">
              Prefer to chat first?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Message us on WhatsApp and we&apos;ll answer your questions
              directly.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              data-ocid="enquiry.whatsapp_button"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-success px-5 py-3 text-sm font-semibold text-success-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
            <p className="mt-2 text-xs text-muted-foreground">
              WhatsApp number: placeholder — to be supplied.
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          data-ocid="enquiry.form"
          className="rounded-2xl border border-border bg-card p-6 shadow-subtle md:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enq-name"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Full Name <span className="text-destructive">*</span>
              </label>
              <input
                id="enq-name"
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "enq-name-error" : undefined}
                data-ocid="enquiry.name_input"
                className={inputClass}
                placeholder="Your full name"
              />
              {errors.name && (
                <p
                  id="enq-name-error"
                  data-ocid="enquiry.name_error"
                  className="mt-1.5 text-xs text-destructive"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enq-phone"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Mobile Number <span className="text-destructive">*</span>
              </label>
              <input
                id="enq-phone"
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "enq-phone-error" : undefined}
                data-ocid="enquiry.phone_input"
                className={inputClass}
                placeholder="10-digit mobile number"
              />
              {errors.phone && (
                <p
                  id="enq-phone-error"
                  data-ocid="enquiry.phone_error"
                  className="mt-1.5 text-xs text-destructive"
                >
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enq-email"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Email Address <span className="text-destructive">*</span>
              </label>
              <input
                id="enq-email"
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "enq-email-error" : undefined}
                data-ocid="enquiry.email_input"
                className={inputClass}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p
                  id="enq-email-error"
                  data-ocid="enquiry.email_error"
                  className="mt-1.5 text-xs text-destructive"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enq-area"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Locality / Area <span className="text-destructive">*</span>
              </label>
              <input
                id="enq-area"
                type="text"
                value={form.area}
                onChange={(e) => update("area", e.target.value)}
                aria-invalid={!!errors.area}
                aria-describedby={errors.area ? "enq-area-error" : undefined}
                data-ocid="enquiry.area_input"
                className={inputClass}
                placeholder="e.g. Powai, Andheri East"
              />
              {errors.area && (
                <p
                  id="enq-area-error"
                  data-ocid="enquiry.area_error"
                  className="mt-1.5 text-xs text-destructive"
                >
                  {errors.area}
                </p>
              )}
            </div>

            <fieldset className="sm:col-span-2">
              <legend className="mb-2 block text-sm font-medium text-foreground">
                Customer Type
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {CUSTOMER_TYPES.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-input bg-background px-4 py-3 text-sm font-medium text-foreground transition-smooth has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <input
                      type="radio"
                      name="customerType"
                      value={opt.value}
                      checked={form.customerType === opt.value}
                      onChange={() => update("customerType", opt.value)}
                      data-ocid={`enquiry.customer_${opt.value}`}
                      className="size-4 accent-primary"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 block text-sm font-medium text-foreground">
                Meal Preference
              </legend>
              <div className="flex gap-3">
                {[
                  { value: MealPreference.veg, label: "Veg" },
                  { value: MealPreference.nonVeg, label: "Non-veg" },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border border-input bg-background px-4 py-3 text-sm font-medium text-foreground transition-smooth has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <input
                      type="radio"
                      name="mealPreference"
                      value={opt.value}
                      checked={form.mealPreference === opt.value}
                      onChange={() => update("mealPreference", opt.value)}
                      data-ocid={`enquiry.meal_${opt.value}`}
                      className="size-4 accent-primary"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 block text-sm font-medium text-foreground">
                Lunch / Dinner / Both
              </legend>
              <div className="flex gap-2">
                {MEAL_SLOTS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-input bg-background px-3 py-3 text-sm font-medium text-foreground transition-smooth has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <input
                      type="radio"
                      name="mealSlot"
                      value={opt.value}
                      checked={form.mealSlot === opt.value}
                      onChange={() => update("mealSlot", opt.value)}
                      data-ocid={`enquiry.slot_${opt.value}`}
                      className="size-4 accent-primary"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="sm:col-span-2">
              <label
                htmlFor="enq-message"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Additional Requirements{" "}
                <span className="text-muted-foreground">(optional)</span>
              </label>
              <textarea
                id="enq-message"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                rows={3}
                data-ocid="enquiry.message_input"
                className={inputClass}
                placeholder="Any allergies, spice level or delivery notes?"
              />
            </div>
          </div>

          {mutation.isError && (
            <p
              role="alert"
              data-ocid="enquiry.error_state"
              className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              We couldn&apos;t send your enquiry. Please try again.
            </p>
          )}
          {submitted && (
            <output
              data-ocid="enquiry.success_state"
              className="mt-4 flex items-start gap-2 rounded-xl bg-success/10 px-4 py-3 text-sm text-success"
            >
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              <span>
                Thank you! Your enquiry is in — we&apos;ll call you shortly to
                confirm your tiffin.
              </span>
            </output>
          )}

          <button
            type="submit"
            disabled={mutation.isPending}
            data-ocid="enquiry.submit_button"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                <Send className="size-4" aria-hidden="true" />
                Get Meal Updates
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
