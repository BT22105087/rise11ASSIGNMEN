import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

// eslint-disable-next-line react/prop-types
const PageHeading = ({ icon, title, description, action }) => (
  <div className="flex flex-col gap-4 rounded-t-xl bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-500">
        <FontAwesomeIcon icon={icon} />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </div>
    {action}
  </div>
)

export default PageHeading
