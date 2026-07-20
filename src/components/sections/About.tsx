import { STATISTICS } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[var(--surface)] border-y border-[var(--color-border)]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <p className="text-[var(--accent)] font-semibold tracking-wider uppercase text-sm mb-4">Իմ մասին</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-6">
              Ստեղծագործ մոտեցում՝ հստակ նպատակի համար։
            </h2>
            <div className="text-lg text-gray-700 space-y-4">
              <p>
                Ես Մայան եմ՝ կոնտենտ ստեղծող և SMM մասնագետ։ Օգնում եմ բիզնեսներին և անհատներին իրենց գաղափարները ներկայացնել պարզ, գեղեցիկ և հիշվող ձևով։
              </p>
              <p>
                Յուրաքանչյուր նախագծում համադրում եմ ստեղծագործ միտքը, սոցիալական մեդիայի ռազմավարությունը և մոբայլ նկարահանման հնարավորությունները։
              </p>
            </div>
            
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex text-[var(--accent)] font-semibold hover:text-[var(--color-accent-hover)] transition-colors text-lg"
              >
                Քննարկել համագործակցությունը →
              </a>
            </div>
          </div>

          <div className="bg-[var(--secondary)]/40 p-8 md:p-12 rounded-3xl grid grid-cols-1 sm:grid-cols-3 gap-8">
            {STATISTICS.map((stat, idx) => (
              <div key={idx} className="text-center sm:text-left">
                <div className="text-4xl lg:text-5xl font-bold text-[var(--accent)] mb-2">
                  {stat.value}
                </div>
                <div className="text-[var(--foreground)] font-medium leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
