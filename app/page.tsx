import { Hero } from "./components/Hero";
import { Reveal, DrawnRule } from "./components/Motion";
import { Logo, OliveBranch } from "./components/Logo";
import { Newsletter } from "./components/Newsletter";

function Marker({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-10 flex items-center justify-center gap-4">
      <span className="font-display text-2xl italic text-oro">{n}</span>
      <span className="font-mono text-[0.62rem] uppercase tracking-wide2 text-carbon/45">
        {label}
      </span>
    </div>
  );
}

export default function Page() {
  return (
    <main className="relative">
      <Hero />

      <div className="mx-auto max-w-reading px-6">
        <DrawnRule />
      </div>

      {/* I — MANIFIESTO */}
      <section id="manifiesto" className="mx-auto max-w-reading px-6 py-24 sm:py-32">
        <Reveal>
          <Marker n="I" label="Manifiesto" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="dropcap font-serif text-[1.18rem] leading-[1.85] text-carbon/90">
            Los romanos tenían dos palabras para lo que la mayoría llamamos
            vida. <em className="text-laurel">Negotium</em>: el trabajo, el
            comercio, la cosa que ocupa. <em className="text-laurel">Otium</em>:
            el ocio cultivado, las cartas a Ático, los libros que importan, las
            horas con los hijos. La vida vivida.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-7 font-serif text-[1.18rem] leading-[1.85] text-carbon/90">
            Construimos una inteligencia que hace el negotium. No lo evita: lo
            absorbe. Te devuelve el otium.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-7 font-display text-3xl italic leading-snug text-carbon">
            No prometemos hacerte más productivo. Prometemos devolverte lo que
            ya era tuyo.
          </p>
        </Reveal>
      </section>

      {/* II — OPUS (producto como ejercicio) */}
      <section id="opus" className="bg-piedra/30">
        <div className="mx-auto max-w-reading px-6 py-24 sm:py-32">
          <Reveal>
            <Marker n="II" label="Opus · el producto" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-center font-display text-4xl font-light italic leading-tight text-carbon sm:text-5xl">
              La máquina toma el comercio.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 font-serif text-[1.12rem] leading-[1.8] text-carbon/85">
              Empezamos donde el negotium es más espeso y más medible: el
              estudio contable. Conciliaciones bancarias, carga de comprobantes,
              armado de declaraciones — el trabajo que ocupa tres personas y no
              deja nada para pensar. Otium lo absorbe.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-12 space-y-8">
              {[
                {
                  k: "conciliatio",
                  t: "Cruza extractos y comprobantes durante la noche. Por la mañana, las diferencias ya están señaladas.",
                },
                {
                  k: "labor",
                  t: "Lee, clasifica e imputa facturas, retenciones y percepciones. El equipo deja de tipear y empieza a decidir.",
                },
                {
                  k: "silentium",
                  t: "No avisa por avisar. Una interrupción con sentido en lugar de doscientas sin él.",
                },
              ].map((row) => (
                <li key={row.k} className="grid gap-2 sm:grid-cols-[8rem_1fr] sm:gap-6">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-oro">
                    {row.k}
                  </span>
                  <span className="font-serif text-[1.08rem] leading-relaxed text-carbon/85">
                    {row.t}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-14 text-center font-display text-2xl italic text-laurel">
              Negotium es la negación del ocio. Devolvértelo es devolverte vida.
            </p>
          </Reveal>
        </div>
      </section>

      {/* III — ACADEMIA */}
      <section id="academia" className="mx-auto max-w-reading px-6 py-24 sm:py-32">
        <Reveal>
          <Marker n="III" label="Academia · la escuela" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-center font-display text-4xl font-light italic leading-tight text-carbon sm:text-5xl">
            Lo que se automatiza, se enseña.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-8 font-serif text-[1.12rem] leading-[1.8] text-carbon/85">
            Cuando una empresa automatiza un puesto, parte de lo que paga
            financia la recapacitación gratuita de la persona que lo ocupaba.
            No es caridad ni marketing: es la otra mitad del pacto. La Academia
            la forma para operar la máquina, supervisar su criterio y ocupar el
            lugar que viene después.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-12 space-y-5 border-l-2 border-oro/50 pl-6">
            <p className="font-serif text-[1.08rem] leading-relaxed text-carbon/85">
              Cartas y ensayos largos sobre el trabajo y su contrario.
            </p>
            <p className="font-serif text-[1.08rem] leading-relaxed text-carbon/85">
              Cohortes pequeñas, mentoría real, ritmo de seminario.
            </p>
            <p className="font-serif text-[1.08rem] leading-relaxed text-carbon/85">
              Un sponsor por cada alumno: la empresa que automatizó, paga.
            </p>
          </div>
        </Reveal>
      </section>

      {/* EPÍLOGO + CTA */}
      <section id="epilogo" className="bg-carbon text-hueso">
        <div className="mx-auto max-w-reading px-6 py-28 text-center sm:py-36">
          <Reveal>
            <OliveBranch className="mx-auto mb-10 h-10 w-16 text-oro" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display text-3xl font-light italic leading-snug sm:text-4xl">
              Otium: lo opuesto al ruido. La máquina trabaja para que vos puedas
              pensar.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-sm font-serif leading-relaxed text-hueso/70">
              Dejá tu correo. No mandamos novedades — mandamos algo que valga la
              hora que te tome leerlo.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 [&_*]:!text-hueso [&_input]:border-hueso/30 [&_input]:placeholder:text-hueso/40">
              <Newsletter />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-reading flex-col items-center gap-3 px-6 py-12 text-center">
        <Logo className="text-base" />
        <p className="font-mono text-[0.62rem] uppercase tracking-wide2 text-carbon/45">
          Otium Software · Otium Academia · {new Date().getFullYear()}
        </p>
        <a
          href="mailto:salve@otium.studio"
          className="font-serif text-sm italic text-carbon/65 transition-colors hover:text-oro"
        >
          salve@otium.studio
        </a>
      </footer>
    </main>
  );
}
