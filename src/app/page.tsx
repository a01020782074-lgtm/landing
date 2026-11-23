import ContactForm from "@/components/ContactForm";
import Promo from "@/components/Promo";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col font-sans">
      <Promo />

      <section
        id="contact"
        className="flex scroll-mt-20 justify-center px-4 py-24"
      >
        <div className="flex w-full max-w-2xl flex-col gap-10">
          <header className="flex flex-col items-center gap-3 text-center">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold tracking-widest text-blue-600">
              CONTACT
            </span>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
              문의하기
            </h2>
            <p className="text-slate-600">
              남겨주시면 담당 세무사가 영업일 기준 1일 내 연락드립니다.
            </p>
          </header>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
