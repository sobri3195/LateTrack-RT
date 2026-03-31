const PageHeader = ({ title, subtitle }) => (
  <header className="mb-4">
    <h1 className="text-2xl font-semibold text-slate-800">{title}</h1>
    {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
  </header>
)

export default PageHeader
