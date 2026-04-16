import doctor from "../assets/doctor.png"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#f5f8fb]">
      <div id="produto" className="absolute -top-24" />

      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-start gap-12 px-6 py-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-xs uppercase tracking-[0.35em] text-cyan-600">
            Suplemento nutracêutico
          </h3>

          <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-800 sm:text-5xl lg:text-6xl">
            Artro-C para o cuidado de
            <span className="text-cyan-600"> articulações, músculos e ossos</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Fórmula com colágeno tipo II não desnaturado, cúrcuma, magnésio,
            vitamina D e vitamina K, desenvolvida para suporte à função
            articular, saúde óssea e função muscular.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#composicao"
              className="rounded bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600"
            >
              Ver composição
            </a>

            <a
              href="#beneficios"
              className="rounded border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
            >
              Ver benefícios
            </a>
          </div>

          <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-2xl font-bold text-slate-800">30</p>
              <p className="mt-1 text-sm text-slate-500">cápsulas por embalagem</p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-2xl font-bold text-slate-800">500 mg</p>
              <p className="mt-1 text-sm text-slate-500">por cápsula</p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-2xl font-bold text-slate-800">1</p>
              <p className="mt-1 text-sm text-slate-500">cápsula ao dia</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              Zero açúcares
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              Não contém glúten
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <div className="relative overflow-hidden rounded-3xl shadow-xl">

 <div className="relative overflow-hidden rounded-3xl shadow-xl">

  <img
    src={doctor}
    alt="Profissional em ambiente de pesquisa científica"
    className="h-full w-full object-cover"
  />

  {/* gradiente bem suave */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/50 via-white/15 to-transparent"></div>

</div>

</div>
            
          </div>
        </motion.div>
      </div>
    </section>
  )
}