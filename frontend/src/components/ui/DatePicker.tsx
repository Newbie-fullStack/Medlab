import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react'

interface DatePickerProps {
  value: string
  onChange: (iso: string) => void
  label?: string
  placeholder?: string
  allowPast?: boolean
}

const DAYS   = ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim']
const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']

function isSameDay(a: Date, b: Date) {
  return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate()
}

export default function DatePicker({ value, onChange, label, placeholder = 'Choisir une date', allowPast = true }: DatePickerProps) {
  const today   = new Date(); today.setHours(0,0,0,0)
  const parsed  = value ? new Date(value + 'T00:00:00') : null

  const [open, setOpen] = useState(false)
  const [view, setView] = useState<Date>(parsed ?? new Date())
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  function getCalendarDays(viewDate: Date): (Date | null)[] {
    const first = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1)
    const last  = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0)
    const startDow = (first.getDay() + 6) % 7
    const days: (Date | null)[] = Array(startDow).fill(null)
    for (let d = 1; d <= last.getDate(); d++) days.push(new Date(viewDate.getFullYear(), viewDate.getMonth(), d))
    while (days.length % 7 !== 0) days.push(null)
    return days
  }

  function selectDay(day: Date) {
    if (!allowPast && day < today) return
    const iso = `${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,'0')}-${String(day.getDate()).padStart(2,'0')}`
    onChange(iso)
    setOpen(false)
  }

  const calDays = getCalendarDays(view)
  const displayValue = parsed ? parsed.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : ''

  return (
    <div className="relative" ref={ref}>
      {label && <label className="block text-sm font-medium text-navy mb-1.5">{label}</label>}
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className={`flex items-center justify-between w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-white
          ${open ? 'border-teal-400 ring-2 ring-teal-100' : 'border-warm-400 hover:border-teal-300'}`}
      >
        <span className={displayValue ? 'text-navy font-medium' : 'text-gray-400'}>{displayValue || placeholder}</span>
        <ChevronDown size={14} className={`text-gray-400 transition-transform ml-2 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-50 mt-2 bg-white rounded-2xl shadow-2xl border border-warm-300 p-4" style={{ minWidth: 280 }}>
          <div className="flex items-center justify-between mb-3">
            <button type="button" onClick={() => setView(v => new Date(v.getFullYear(), v.getMonth()-1, 1))} className="p-1.5 rounded-lg hover:bg-warm-100">
              <ChevronLeft size={15} className="text-navy" />
            </button>
            <span className="text-sm font-semibold text-navy">{MONTHS[view.getMonth()]} {view.getFullYear()}</span>
            <button type="button" onClick={() => setView(v => new Date(v.getFullYear(), v.getMonth()+1, 1))} className="p-1.5 rounded-lg hover:bg-warm-100">
              <ChevronRight size={15} className="text-navy" />
            </button>
          </div>
          <div className="grid grid-cols-7 mb-1">
            {DAYS.map(d => <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {calDays.map((day, i) => {
              if (!day) return <div key={i} />
              const disabled   = !allowPast && day < today
              const isToday    = isSameDay(day, new Date())
              const isSelected = parsed && isSameDay(day, parsed)
              return (
                <button key={i} type="button" disabled={disabled} onClick={() => selectDay(day)}
                  className={`h-9 w-full rounded-xl text-sm font-medium transition-all
                    ${disabled ? 'text-gray-300 cursor-not-allowed line-through' : 'cursor-pointer hover:bg-teal-50 hover:text-teal-700'}
                    ${isSelected ? 'bg-gradient-to-br from-navy to-teal text-white shadow-sm' : ''}
                    ${isToday && !isSelected ? 'ring-2 ring-teal-400 text-teal-700' : ''}
                    ${!isSelected && !disabled ? 'text-navy' : ''}`}
                >
                  {day.getDate()}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
