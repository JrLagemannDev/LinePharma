import { motion } from "framer-motion"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}
        <a href="#hero" className="flex items-center gap-3">

          {/* DNA */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-4xl drop-shadow-md"
          >
            🧬
          </motion.div>

          <div className="leading-tight">
            <p className="text-2xl font-light tracking-tight text-slate-700">
              Line<span className="font-semibold text-slate-900">Pharma</span>
            </p>

            <p className="text-[11px] uppercase tracking-[0.28em] text-slate-400">
              Nutraceutical Supplements
            </p>
          </div>

        </a>

        {/* MENU */}
        <nav className="hidden items-center gap-8 text-sm text-slate-600 lg:flex">

          <a href="#hero" className="transition hover:text-cyan-600">
            Início
          </a>

          <a href="#produto" className="transition hover:text-cyan-600">
            Produto
          </a>

          <a href="#composicao" className="transition hover:text-cyan-600">
            Composição
          </a>

          <a href="#beneficios" className="transition hover:text-cyan-600">
            Benefícios
          </a>

          <a href="#ficha" className="transition hover:text-cyan-600">
            Ficha técnica
          </a>

          <a href="#empresa" className="transition hover:text-cyan-600">
            Empresa
          </a>

        </nav>

        {/* BOTÃO */}
        <a
          href="#ficha"
          className="rounded bg-cyan-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-600"
        >
          Saiba mais
        </a>

      </div>
    </header>
  )
}