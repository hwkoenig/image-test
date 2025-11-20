import { useMemo, useState } from 'react'
import catalog from '../images/catalog.json'

function App() {
  const [colorFilter, setColorFilter] = useState('All')
  const [sizeFilter, setSizeFilter] = useState('All')

  const colors = useMemo(() => {
    const set = new Set(catalog.map((i) => i.color))
    return ['All', ...Array.from(set)]
  }, [])

  const sizes = useMemo(() => {
    const set = new Set(catalog.map((i) => i.size))
    return ['All', ...Array.from(set)]
  }, [])

  const filtered = useMemo(() => {
    return catalog.filter((item) => {
      const byColor = colorFilter === 'All' || item.color === colorFilter
      const bySize = sizeFilter === 'All' || item.size === sizeFilter
      return byColor && bySize
    })
  }, [colorFilter, sizeFilter])

  // Eagerly import all images so Vite bundles them for production
  const imageMap = useMemo(() => {
    const files = import.meta.glob('../images/*', { eager: true, as: 'url' })
    return files
  }, [])

  const srcFor = (title) => imageMap[`../images/${title}`] || ''

  return (
    <div className="max-w-6xl mx-auto p-6">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h1 className="text-2xl font-semibold">Image Gallery</h1>
        <div className="flex gap-3">
          <label className="flex items-center gap-2 text-sm">
            <span className="opacity-80">Color</span>
            <select
              className="px-2 py-1 rounded-md bg-neutral-900 border border-neutral-700"
              value={colorFilter}
              onChange={(e) => setColorFilter(e.target.value)}
            >
              {colors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="opacity-80">Size</span>
            <select
              className="px-2 py-1 rounded-md bg-neutral-900 border border-neutral-700"
              value={sizeFilter}
              onChange={(e) => setSizeFilter(e.target.value)}
            >
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <section className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4 text-left">
        {filtered.map((item) => (
          <figure
            key={item.title}
            className="flex flex-col gap-2 bg-neutral-900 border border-neutral-800 rounded-lg p-2"
          >
            <img
              className="w-full h-[180px] object-cover rounded-md bg-black/70 md:h-[220px]"
              src={srcFor(item.title)}
              alt={`${item.title} — ${item.color}, ${item.size}`}
              loading="lazy"
            />
            <figcaption className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-sm mr-1">{item.title}</span>
              <span className="text-xs px-2 py-0.5 rounded-full border border-neutral-700 text-neutral-300">
                {item.color}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full border border-neutral-700 text-neutral-300">
                {item.size}
              </span>
            </figcaption>
          </figure>
        ))}
      </section>
    </div>
  )
}

export default App
