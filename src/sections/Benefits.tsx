import { motion } from "framer-motion"

const benefits = [
  {
    title: "Função articular",
    text: "O colágeno tipo II não desnaturado auxilia na manutenção da função articular, contribuindo para o cuidado contínuo das articulações.",
  },
  {
    title: "Saúde óssea",
    text: "A vitamina K auxilia na manutenção dos ossos. O magnésio e a vitamina D auxiliam na formação de ossos e dentes.",
  },
  {
    title: "Absorção de cálcio e fósforo",
    text: "A vitamina D auxilia na absorção de cálcio e fósforo, nutrientes importantes para o metabolismo mineral e a saúde óssea.",
  },
  {
    title: "Suporte muscular",
    text: "A composição com magnésio e vitamina D oferece suporte à função muscular, integrando o cuidado com músculos e mobilidade.",
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-600">
            Benefícios
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-800 sm:text-4xl">
            Benefícios centrais do Artro-C
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Fórmula desenvolvida para o cuidado das articulações, músculos e
            ossos, com ativos selecionados para suporte funcional e saúde
            estrutural.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:bg-white"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500 text-lg font-semibold text-white">
                +
              </div>

              <h3 className="text-xl font-semibold text-slate-800">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {item.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}