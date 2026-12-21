import { faScaleBalanced } from '@fortawesome/free-solid-svg-icons'
import PageHeading from './PageHeading'

const activities = [
  { title: 'Document uploaded', detail: 'Agreement under disputes.pdf', time: '10:24 AM' },
  { title: 'Case status changed', detail: 'JUR-2048 moved to In review', time: 'Yesterday' },
  { title: 'Claim submitted', detail: 'Payment recovery claim was submitted', time: 'Dec 12' },
]

const ActivitiesPage = () => (
  <div className="h-full rounded-2xl bg-slate-100 p-4 md:p-6">
    <PageHeading icon={faScaleBalanced} title="Activities" description="Your latest claim updates" />
    <div className="mt-5 rounded-2xl bg-white p-5">
      {activities.map((item, index) => (
        <div key={item.title} className="grid grid-cols-[44px_1fr_auto] gap-3 border-b border-slate-100 py-4 last:border-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-500">
            {index + 1}
          </div>
          <div>
            <p className="font-bold text-slate-800">{item.title}</p>
            <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
          </div>
          <time className="text-xs font-semibold text-slate-400">{item.time}</time>
        </div>
      ))}
    </div>
  </div>
)

export default ActivitiesPage
