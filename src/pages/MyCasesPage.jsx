import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFolderOpen, faPlus } from '@fortawesome/free-solid-svg-icons'
import PageHeading from './PageHeading'

const cases = [
  { id: 'JUR-2048', title: 'Service contract dispute', status: 'In review', updated: 'Today' },
  { id: 'JUR-1983', title: 'Payment recovery claim', status: 'Draft', updated: 'Yesterday' },
  { id: 'JUR-1751', title: 'Property damage claim', status: 'Submitted', updated: 'Dec 12' },
]

const MyCasesPage = () => (
  <div className="h-full rounded-2xl bg-slate-100 p-4 md:p-6">
    <PageHeading
      icon={faFolderOpen}
      title="My Cases"
      description="Review and manage your claims"
      action={
        <button className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-600">
          <FontAwesomeIcon icon={faPlus} /> New case
        </button>
      }
    />
    <div className="grid gap-4 bg-slate-100 pt-5 lg:grid-cols-3">
      {cases.map((item) => (
        <article key={item.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-600">{item.status}</span>
            <span className="text-xs font-semibold text-slate-400">{item.updated}</span>
          </div>
          <h2 className="mt-5 text-lg font-bold text-slate-800">{item.title}</h2>
          <p className="mt-1 text-sm text-slate-400">{item.id}</p>
          <button className="mt-5 text-sm font-bold text-sky-500 hover:text-sky-600">View case</button>
        </article>
      ))}
    </div>
  </div>
)

export default MyCasesPage
