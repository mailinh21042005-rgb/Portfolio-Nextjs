import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4">
      <section className="py-10 sm:py-14">
        <h1 className="mb-6 text-3xl font-extrabold text-slate-800 dark:text-white">
          Liên hệ
        </h1>
        <ContactForm />
      </section>
    </main>
  );
}
