const ModalForm = ({ open, title, children, onClose }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 flex items-end bg-slate-900/30 p-3 sm:items-center sm:justify-center">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 shadow-soft">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
          <button className="text-sm text-slate-500" onClick={onClose}>
            Tutup
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default ModalForm
