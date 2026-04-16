import { motion } from "framer-motion"

export default function Faq() {
  return (
    <section id="empresa" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-600">
              Line Pharma
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-800 sm:text-4xl">
              Nutracêuticos com base científica para cuidado e prevenção
            </h2>

            <p className="mt-6 text-base leading-7 text-slate-600 sm:text-lg">
              A Line Pharma atua com foco em suplementação nutracêutica,
              desenvolvendo produtos voltados ao cuidado contínuo da saúde com
              uma comunicação técnica, clara e alinhada à divulgação científica.
            </p>

            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Sua proposta reúne ciência, prevenção e bem-estar em formulações
              pensadas para integrar a rotina de cuidado de forma prática,
              responsável e institucional.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="rounded-3xl border border-slate-200 bg-[#f5f8fb] p-8 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">🧬</div>

              <div>
                <p className="text-xl font-semibold text-slate-800">
                  LinePharma
                </p>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  Nutraceutical Supplements
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4 text-sm leading-7 text-slate-600">
              <p>
                Pesquisa, prevenção e suplementação em uma proposta visual e
                institucional voltada à área da saúde.
              </p>

              <p>
                Comunicação construída para apresentar produtos nutracêuticos com
                clareza, credibilidade e linguagem técnico-científica.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}