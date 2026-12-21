import { faScaleBalanced } from '@fortawesome/free-solid-svg-icons'
import PageHeading from './PageHeading'

const OpenDisputePage = () => (
  <div className="h-full rounded-2xl bg-slate-100 p-4 md:p-6">
    <PageHeading icon={faScaleBalanced} title="Open a Dispute" description="Start a new dispute with the required details" />
    <form className="mt-5 grid gap-5 rounded-2xl bg-white p-5 md:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
      <label className="text-sm font-bold text-slate-700">
        Dispute title
        <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-sky-400" placeholder="What is the dispute about?" />
      </label>
      <label className="text-sm font-bold text-slate-700">
        Dispute category
        <select className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-sky-400">
          <option>Contract dispute</option>
          <option>Payment dispute</option>
          <option>Property dispute</option>
          <option>Service dispute</option>
        </select>
      </label>
      <label className="text-sm font-bold text-slate-700 md:col-span-2">
        Description
        <textarea className="mt-2 min-h-32 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-sky-400" placeholder="Describe the issue and the resolution you are seeking" />
      </label>
      <div className="md:col-span-2">
        <button className="rounded-full bg-sky-500 px-6 py-3 text-sm font-bold text-white hover:bg-sky-600">Continue dispute</button>
      </div>
    </form>
  </div>
)

export default OpenDisputePage
