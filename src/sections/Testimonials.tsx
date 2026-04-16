import { motion } from "framer-motion"

const composition = [
  {
    title: "Colágeno tipo II não desnaturado",
    text: "Proteína estrutural presente na cartilagem articular. Auxilia na manutenção da função articular e na integridade das articulações.",
  },
  {
    title: "Extrato de cúrcuma",
    text: "Fonte de curcumina, composto bioativo associado a propriedades antioxidantes e suporte ao equilíbrio inflamatório.",
  },
  {
    title: "Magnésio",
    text: "Mineral essencial envolvido em diversas reações metabólicas, contribuindo para função muscular e formação de ossos e dentes.",
  },
  {
    title: "Vitamina D",
    text: "Auxilia na absorção de cálcio e fósforo, contribuindo para a manutenção da saúde óssea e função muscular.",
  },
  {
    title: "Vitamina K",
    text: "Participa do metabolismo do cálcio e auxilia na manutenção da saúde dos ossos.",
  },
]

export default function Testimonials() {
  return (
    <section id="composicao" className="bg-[#f5f8fb] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-600">
            Composição
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-800 sm:text-4xl">
            Componentes da fórmula Artro-C
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            A formulação do Artro-C combina ativos amplamente utilizados em
            suplementação nutracêutica voltada ao suporte articular, muscular e
            ósseo.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {composition.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 h-1.5 w-12 rounded-full bg-cyan-500" />

              <h3 className="text-lg font-semibold text-slate-800">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}