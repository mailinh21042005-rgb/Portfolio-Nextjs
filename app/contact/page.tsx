import { ContactSocialCards } from "@/components/ContactSocialCards";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-sky-200/70 bg-white/75 shadow-xl shadow-sky-950/5 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/75 dark:shadow-black/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl dark:bg-sky-500/10"
        />

        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
            <span className="h-px w-8 bg-sky-500" />
            Kết nối với mình
            <span className="font-mono tracking-normal text-slate-400 dark:text-slate-500">
              / 05
            </span>
          </p>

          <h1 className="mt-7 font-allura text-6xl font-normal leading-tight tracking-wide text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
            Get in Touch.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            Nếu bạn muốn trao đổi về cơ hội hợp tác hoặc đơn giản chỉ là gửi lời chào, hãy kết nối với mình thông qua các kênh bên dưới hoặc cũng có thể để lại lời nhắn trực tiếp cho mình nhé 
          </p>
        </div>

        {/* Nội dung chính: Cột trái (GitHub & LinkedIn) + Cột phải (ContactForm) */}
        <div className="relative z-10 border-t border-sky-100/80 px-6 py-8 sm:px-10 sm:py-12 lg:px-16 dark:border-slate-700/80">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <ContactSocialCards />

            <div className="rounded-2xl border border-sky-100/90 bg-white/80 p-5 shadow-sm sm:p-7 dark:border-slate-700/80 dark:bg-slate-950/40">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Gửi lời nhắn
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Mình sẽ phản hồi qua email trong thời gian sớm nhất.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}