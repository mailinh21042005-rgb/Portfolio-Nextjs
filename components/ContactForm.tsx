'use client';

import { toast } from 'sonner';
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Button } from '@/components/ui/button';

type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });

  function update(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;

    setForm((old) => ({ ...old, [name]: value }));

    setErrors((old) => ({ ...old, [name]: '' }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const next: ContactFormErrors = {};

    if (!form.name.trim()) {
      next.name = 'Vui lòng nhập họ tên.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Vui lòng nhập email hợp lệ.';
    }

    if (form.message.trim().length < 10) {
      next.message = 'Tin nhắn phải có ít nhất 10 ký tự.';
    }

    setErrors(next);

    if (Object.keys(next).length > 0) return;

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === 'object' &&
          result !== null &&
          'error' in result &&
          typeof result.error === 'string'
            ? result.error
            : 'Không thể gửi tin nhắn.';

        throw new Error(message);
      }

      toast.success('Gửi tin nhắn thành công!');
      setForm({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Không thể gửi tin nhắn. Vui lòng thử lại.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="max-w-2xl space-y-5 rounded-2xl border border-sky-200/70 bg-white/70 p-6 shadow-lg shadow-sky-950/5 backdrop-blur-md sm:p-8 dark:border-slate-700 dark:bg-slate-900/70"
    >
      <div className="space-y-2">
        <label
          htmlFor="contact-name"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Họ và tên
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          required
          value={form.name}
          onChange={update}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-950/50 dark:text-white"
          placeholder="Tên của bạn"
        />
        {errors.name && (
          <p
            id="contact-name-error"
            role="alert"
            className="text-sm text-red-600 dark:text-red-400"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-email"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          value={form.email}
          onChange={update}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-950/50 dark:text-white"
          placeholder="you@example.com"
        />
        {errors.email && (
          <p
            id="contact-email-error"
            role="alert"
            className="text-sm text-red-600 dark:text-red-400"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Tin nhắn
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={5000}
          required
          value={form.message}
          onChange={update}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? 'contact-message-error' : undefined
          }
          className="w-full resize-y rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-950/50 dark:text-white"
          placeholder="Bạn muốn trao đổi điều gì?"
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="text-sm text-red-600 dark:text-red-400"
          >
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="h-11 w-full rounded-xl bg-sky-600 px-5 font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400"
      >
        {submitting ? 'Đang gửi...' : 'Gửi tin nhắn'}
      </Button>
    </form>
  );
}