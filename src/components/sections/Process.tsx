import { PROCESS_STEPS } from "@/lib/data";

export default function Process() {
  return (
    <section className="py-24 bg-[var(--background)]">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Ինչպե՞ս է սկսվում համագործակցությունը։
          </h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-[28px] top-4 bottom-4 w-0.5 bg-[var(--color-border)] z-0"></div>

          <div className="space-y-12 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-6 md:gap-8 group">
                {/* Step Number Circle */}
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[var(--surface)] border-2 border-[var(--color-border)] flex items-center justify-center text-xl font-bold text-[var(--foreground)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors shadow-sm relative z-10">
                  {idx + 1}
                </div>
                
                {/* Step Content */}
                <div className="bg-[var(--surface)] p-8 rounded-2xl border border-[var(--color-border)] flex-grow shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-[var(--foreground)] mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-lg">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
