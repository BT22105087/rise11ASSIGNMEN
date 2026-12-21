import { faCalendarDays } from '@fortawesome/free-solid-svg-icons'
import PageHeading from './PageHeading'

const calendarDays = Array.from({ length: 35 }, (_, index) => {
  const day = index - 2
  return day >= 1 && day <= 31 ? day : null
})

const CalendarPage = () => (
  <div className="h-full rounded-2xl bg-slate-100 p-4 md:p-6">
    <PageHeading
      icon={faCalendarDays}
      title="Calendar"
      description="Upcoming hearings and deadlines"
      action={<button className="rounded-full border border-sky-200 px-4 py-2 text-sm font-bold text-sky-600">December 2026</button>}
    />
    <div className="mt-5 overflow-hidden rounded-2xl bg-white">
      <div className="grid grid-cols-7 border-b border-slate-100 text-center text-xs font-bold uppercase text-slate-400">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="py-3">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {calendarDays.map((day, index) => (
          <div key={index} className="min-h-16 border-b border-r border-slate-100 p-2 text-sm text-slate-500 last:border-r-0 sm:min-h-24">
            {day}
            {day === 14 && <span className="mt-2 block rounded bg-sky-100 px-2 py-1 text-xs font-bold text-sky-600">Hearing</span>}
            {day === 21 && <span className="mt-2 block rounded bg-amber-100 px-2 py-1 text-xs font-bold text-amber-700">Deadline</span>}
          </div>
        ))}
      </div>
    </div>
  </div>
)

export default CalendarPage
