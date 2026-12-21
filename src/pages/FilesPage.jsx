import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFileLines, faPlus } from '@fortawesome/free-solid-svg-icons'
import PageHeading from './PageHeading'

const files = [
  { name: 'Agreement under disputes.pdf', type: 'PDF', size: '1.8 MB', date: 'Today' },
  { name: 'Identity document.jpg', type: 'Image', size: '842 KB', date: 'Yesterday' },
  { name: 'Supporting evidence.zip', type: 'Archive', size: '4.2 MB', date: 'Dec 12' },
]

const FilesPage = () => (
  <div className="h-full rounded-2xl bg-slate-100 p-4 md:p-6">
    <PageHeading
      icon={faFileLines}
      title="Files"
      description="Documents uploaded for your cases"
      action={
        <button className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-600">
          <FontAwesomeIcon icon={faPlus} /> Upload file
        </button>
      }
    />
    <div className="mt-5 overflow-x-auto rounded-2xl bg-white">
      <table className="w-full min-w-[600px] text-left">
        <thead className="border-b border-slate-100 text-xs uppercase text-slate-400">
          <tr>
            <th className="px-5 py-4">Name</th>
            <th className="px-5 py-4">Type</th>
            <th className="px-5 py-4">Size</th>
            <th className="px-5 py-4">Uploaded</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => (
            <tr key={file.name} className="border-b border-slate-50 text-sm last:border-0">
              <td className="px-5 py-4 font-bold text-slate-700">{file.name}</td>
              <td className="px-5 py-4 text-slate-500">{file.type}</td>
              <td className="px-5 py-4 text-slate-500">{file.size}</td>
              <td className="px-5 py-4 text-slate-500">{file.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)

export default FilesPage
