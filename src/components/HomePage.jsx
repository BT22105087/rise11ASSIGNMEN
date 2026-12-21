import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import logo from '../assets/high_resolution_logo.png'

const HomePage = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fbff] text-slate-900">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Jur" className="h-11 w-11 object-contain" />
          <span className="text-2xl font-bold tracking-tight">Jur</span>
        </div>
        <Link
          to="/dashboard"
          className="rounded-full border border-sky-200 bg-white px-5 py-2.5 text-sm font-semibold text-sky-600 shadow-sm transition hover:border-sky-300 hover:bg-sky-50"
        >
          My claims
        </Link>
      </nav>

      <section className="mx-auto grid min-h-[calc(100vh-84px)] max-w-7xl items-center gap-12 px-6 pb-16 pt-8 md:grid-cols-[1.05fr_.95fr] md:px-10 md:pb-20">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white px-4 py-2 text-sm font-semibold text-sky-600 shadow-sm">
            <FontAwesomeIcon icon={faShieldHalved} />
            Simple, secure claim filing
          </div>
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-950 md:text-7xl">
            Resolve your claim,
            <span className="block text-sky-500">without the stress.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Submit your information, upload supporting files, and keep track of every step in one clear workspace.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/dashboard"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-sky-500 px-7 py-4 font-bold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-600"
            >
              File a claim
              <FontAwesomeIcon icon={faArrowRight} className="transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-slate-500">
            <span>About 5 minutes</span>
            <span>Secure uploads</span>
            <span>Real-time progress</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-10 rounded-full bg-sky-100/70 blur-3xl" />
          <div className="relative rotate-2 rounded-[2rem] border border-sky-100 bg-white p-5 shadow-[0_30px_80px_-30px_rgba(56,189,248,.35)]">
            <div className="rounded-[1.4rem] bg-slate-50 p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-400">Current claim</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">File your claim</p>
                </div>
                <div className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-600">In progress</div>
              </div>
              <div className="mb-6 flex items-center">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex flex-1 items-center last:flex-none">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                      step === 1 ? 'bg-sky-500 text-white' : 'border-2 border-sky-100 bg-white text-sky-300'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && <div className="h-1 flex-1 bg-sky-100" />}
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border-2 border-dashed border-sky-200 bg-white p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-xl font-bold text-sky-500">+</div>
                <p className="mt-4 font-bold text-slate-800">Upload supporting documents</p>
                <p className="mt-1 text-sm text-slate-400">PDF, JPG or PNG</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage
