import { useRef, useState } from 'react';
import { AlertCircleIcon, CheckCircleIcon } from './Icons';

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedEntry, setSubmittedEntry] = useState(null);
  const alertRef = useRef(null);

  function validate(values) {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!values.topic.trim()) {
      nextErrors.topic = 'Please enter a topic.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Please write your message.';
    }
    return nextErrors;
  }

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedEntry(null);
      return;
    }

    setErrors({});
    setSubmittedEntry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      topic: formData.topic.trim(),
    });
    setFormData(INITIAL_FORM);
    window.requestAnimationFrame(() => {
      alertRef.current?.focus();
    });
  }

  return (
    <div>
      <h2 className="mb-5 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
        Send a message
      </h2>

      {submittedEntry && (
        <div
          ref={alertRef}
          role="status"
          tabIndex={-1}
          className="mb-6 rounded-xl border border-denim-brand bg-tag-bg p-4 text-tag-text"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-denim" />
            <div className="min-w-0 flex-1">
              <p className="m-0 font-semibold">
                Thanks, {submittedEntry.name}. Your message about &ldquo;
                {submittedEntry.topic}&rdquo; is ready to send.
              </p>
              <p className="mt-1 mb-3 text-sm text-slate">
                Demo confirmation recorded for {submittedEntry.email}. Direct email
                replies normally go out within one working day.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedEntry(null)}
                className="inline-flex min-h-11 items-center rounded-lg border border-denim-brand bg-card px-3.5 py-2 text-sm font-medium text-denim hover:bg-denim-brand/10"
              >
                Send another message
              </button>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block font-semibold text-ink">
            Full name
          </label>
          <input
            id="fullName"
            name="name"
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'fullName-error' : undefined}
            className={`min-h-11 w-full rounded-lg border bg-card px-3.5 py-2.5 text-ink placeholder:text-slate focus:border-denim-brand ${
              errors.name ? 'border-clay' : 'border-border-ui'
            }`}
          />
          {errors.name && (
            <p
              id="fullName-error"
              className="mt-1.5 mb-0 flex items-center gap-1.5 text-[13px] font-medium text-clay"
            >
              <AlertCircleIcon className="h-4 w-4 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="emailAddress" className="mb-1 block font-semibold text-ink">
            Email address
          </label>
          <p className="mb-2 text-[13px] text-slate">
            So I can reply. Nothing else is sent here.
          </p>
          <input
            id="emailAddress"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@email.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'emailAddress-error' : undefined}
            className={`min-h-11 w-full rounded-lg border bg-card px-3.5 py-2.5 text-ink placeholder:text-slate focus:border-denim-brand ${
              errors.email ? 'border-clay' : 'border-border-ui'
            }`}
          />
          {errors.email && (
            <p
              id="emailAddress-error"
              className="mt-1.5 mb-0 flex items-center gap-1.5 text-[13px] font-medium text-clay"
            >
              <AlertCircleIcon className="h-4 w-4 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="topic" className="mb-1 block font-semibold text-ink">
            Topic
          </label>
          <p className="mb-2 text-[13px] text-slate">What is this regarding?</p>
          <input
            id="topic"
            name="topic"
            type="text"
            value={formData.topic}
            onChange={(e) => handleChange('topic', e.target.value)}
            placeholder="Write a subject"
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? 'topic-error' : undefined}
            className={`min-h-11 w-full rounded-lg border bg-card px-3.5 py-2.5 text-ink placeholder:text-slate focus:border-denim-brand ${
              errors.topic ? 'border-clay' : 'border-border-ui'
            }`}
          />
          {errors.topic && (
            <p
              id="topic-error"
              className="mt-1.5 mb-0 flex items-center gap-1.5 text-[13px] font-medium text-clay"
            >
              <AlertCircleIcon className="h-4 w-4 shrink-0" />
              <span>{errors.topic}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="messageText" className="mb-1 block font-semibold text-ink">
            Message
          </label>
          <p className="mb-2 text-[13px] text-slate">
            A sentence on what you need is enough to start.
          </p>
          <textarea
            id="messageText"
            name="message"
            rows={5}
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
            placeholder="Tell me about the site..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'messageText-error' : undefined}
            className={`w-full rounded-lg border bg-card px-3.5 py-2.5 text-ink placeholder:text-slate focus:border-denim-brand ${
              errors.message ? 'border-clay' : 'border-border-ui'
            }`}
          />
          {errors.message && (
            <p
              id="messageText-error"
              className="mt-1.5 mb-0 flex items-center gap-1.5 text-[13px] font-medium text-clay"
            >
              <AlertCircleIcon className="h-4 w-4 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="btn-brand-gradient inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-[0.95rem] font-medium"
        >
          Send message
        </button>

        <p className="mb-0 text-sm text-slate">
          Replies come from the address listed under Direct channels. Form validation
          runs locally in React before sending.
        </p>
      </form>
    </div>
  );
}
