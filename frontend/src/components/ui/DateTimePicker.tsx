import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown, Calendar, Clock } from 'lucide-react'

interface DisabledSlot {
  date: string  // YYYY-MM-DD
  hours: string[]  // ["09:00", "10:30", ...]
}

interface DateTimePickerProps {
  value: string
  onChange: (iso: string) => void
  label?: string
  placeholder?: string
  disabledDates?: string[]
  disabledSlots?: DisabledSlot[]
  required?: boolean
}

const DAYS   = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']

function toLocalISO(date: Date, hour: number, minute: number): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(hour)}:${pad(minute)}`
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

export default function DateTimePicker({ value, onChange, label, placeholder = 'Choisir une date et heure', disabledDates = [], disabledSlots = [], required }: DateTimePickerProps) {
  const today   = new Date(); today.setHours(0,0,0,0)
  const parsed  = value ? new Date(value) : null

  const [open,    setOpen]    = useState(false)
  const [view,    setView]    = useState<Date>(parsed ?? new Date())
  const [selDate, setSelDate] = useState<Date | null>(parsed)
  const [hour,    setHour]    = useState(parsed ? parsed.getHours()   : 9)
  const [minute,  setMinute]  = useState(parsed ? parsed.getMinutes() : 0)

  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const disabledSet = new Set(disabledDates)

  // Build disabled hours map for selected date
  const disabledHoursMap = new Map<string, string[]>()
  disabledSlots?.forEach(slot => {
    disabledHoursMap.set(slot.date, slot.hours)
  })

  const isHourDisabled = (h: number, m: number): boolean => {
    if (!selDate) return false
    const dateKey = `${selDate.getFullYear()}-${String(selDate.getMonth()+1).padStart(2,'0')}-${String(selDate.getDate()).padStart(2,'0')}`
    const disabledHours = disabledHoursMap.get(dateKey) || []
    const timeStr = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`
    return disabledHours.includes(timeStr)
  }

  function getCalendarDays(viewDate: Date): (Date | null)[] {
    const year  = viewDate.getFullYear()
    const month = viewDate.getMonth()
    const first = new Date(year, month, 1)
    const last  = new Date(year, month + 1, 0)
    const startDow = (first.getDay() + 6) % 7
    const days: (Date | null)[] = Array(startDow).fill(null)
    for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d))
    while (days.length % 7 !== 0) days.push(null)
    return days
  }

  function isDayDisabled(day: Date): boolean {
    if (day < today) return true
    // Block Sundays (0 = Sunday)
    if (day.getDay() === 0) return true
    const iso = `${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,'0')}-${String(day.getDate()).padStart(2,'0')}`
    return disabledSet.has(iso)
  }

  function selectDay(day: Date) {
    if (isDayDisabled(day)) return
    setSelDate(day)
    // Check if current hour is disabled on this new date, if so skip change
    const dateKey = `${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,'0')}-${String(day.getDate()).padStart(2,'0')}`
    const disabledHours = disabledHoursMap.get(dateKey) || []
    const timeStr = `${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`
    if (!disabledHours.includes(timeStr)) {
      onChange(toLocalISO(day, hour, minute))
    }
  }

  function applyTime(h: number, m: number) {
    setHour(h); setMinute(m)
    if (selDate) onChange(toLocalISO(selDate, h, m))
  }

  const calDays = getCalendarDays(view)

  const displayValue = parsed
    ? parsed.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) +
      ' à ' + parsed.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    : ''

  return (
    <div className="relative" ref={ref}>
      {label && (
        <label className="block text-sm font-medium text-navy mb-1.5">
          {label}{required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}

      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-all
          ${open ? 'border-teal-400 ring-2 ring-teal-100' : 'border-warm-400 hover:border-teal-300'}
          bg-white text-left`}
      >
        <span className={displayValue ? 'text-navy font-medium' : 'text-gray-400'}>
          {displayValue || placeholder}
        </span>
        <ChevronDown size={15} className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {/* Popover */}
      {open && (
        <div className="absolute z-50 mt-2 left-0 right-0 bg-white rounded-2xl shadow-2xl border border-warm-300 overflow-hidden">

          {/* ── Calendar ── */}
          <div className="p-4">
            {/* Month nav */}
            <div className="flex items-center justify-between mb-3">
              <button type="button" onClick={() => setView(v => new Date(v.getFullYear(), v.getMonth()-1, 1))}
                className="p-1.5 rounded-lg hover:bg-warm-100 transition-colors">
                <ChevronLeft size={16} className="text-navy" />
              </button>
              <span className="text-sm font-semibold text-navy">
                {MONTHS[view.getMonth()]} {view.getFullYear()}
              </span>
              <button type="button" onClick={() => setView(v => new Date(v.getFullYear(), v.getMonth()+1, 1))}
                className="p-1.5 rounded-lg hover:bg-warm-100 transition-colors">
                <ChevronRight size={16} className="text-navy" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-1">
              {DAYS.map(d => (
                <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">{d}</div>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-0.5">
              {calDays.map((day, i) => {
                if (!day) return <div key={i} />
                const disabled  = isDayDisabled(day)
                const isToday   = isSameDay(day, new Date())
                const isSelected = selDate && isSameDay(day, selDate)
                // Check if day has any disabled slots (not fully blocked, just partial)
                const dateKey = `${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,'0')}-${String(day.getDate()).padStart(2,'0')}`
                const hasDisabledHours = disabledHoursMap.has(dateKey)
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={disabled}
                    onClick={() => selectDay(day)}
                    className={`
                      h-9 w-full rounded-xl text-sm font-medium transition-all relative
                      ${disabled   ? 'text-gray-300 cursor-not-allowed line-through' : 'hover:bg-teal-50 hover:text-teal-700 cursor-pointer'}
                      ${isSelected ? 'bg-gradient-to-br from-navy to-teal text-white shadow-sm hover:from-navy hover:to-teal hover:text-white' : ''}
                      ${isToday && !isSelected ? 'ring-2 ring-teal-400 text-teal-700' : ''}
                      ${!isSelected && !disabled ? 'text-navy' : ''}
                    `}
                  >
                    {day.getDate()}
                    {hasDisabledHours && !disabled && (
                      <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-400 rounded-full" title="Certains créneaux occupés" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* ── Time picker ── */}
          <div className="border-t border-warm-200 px-4 py-3 bg-warm-50">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={14} className="text-teal-600" />
              <span className="text-xs font-semibold text-navy">Heure</span>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={hour}
                onChange={e => {
                  const newHour = Number(e.target.value)
                  if (isHourDisabled(newHour, minute)) {
                    // Don't change if disabled
                    return
                  }
                  applyTime(newHour, minute)
                }}
                className="flex-1 px-3 py-2 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm bg-white text-center font-semibold text-navy"
              >
                {Array.from({length: 13}, (_, i) => i + 7).map(h => (
                  <option key={h} value={h} disabled={isHourDisabled(h, minute)}>
                    {String(h).padStart(2,'0')}h {isHourDisabled(h, minute) ? '(indisponible)' : ''}
                  </option>
                ))}
              </select>
              <span className="text-gray-400 font-bold">:</span>
              <select
                value={minute}
                onChange={e => {
                  const newMinute = Number(e.target.value)
                  if (isHourDisabled(hour, newMinute)) {
                    return
                  }
                  applyTime(hour, newMinute)
                }}
                className="flex-1 px-3 py-2 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm bg-white text-center font-semibold text-navy"
              >
                {[0, 15, 30, 45].map(m => (
                  <option key={m} value={m} disabled={isHourDisabled(hour, m)}>
                    {String(m).padStart(2,'0')} {isHourDisabled(hour, m) ? '(indispo)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Confirm button */}
          <div className="px-4 py-3 border-t border-warm-200 flex items-center justify-between">
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <Calendar size={12} />
              {selDate
                ? selDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) +
                  ' à ' + String(hour).padStart(2,'0') + ':' + String(minute).padStart(2,'0')
                : 'Aucune date sélectionnée'
              }
            </span>
            <button
              type="button"
              disabled={!selDate}
              onClick={() => setOpen(false)}
              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-navy to-teal text-white text-xs font-semibold disabled:opacity-40 hover:shadow-md transition-all"
            >
              Confirmer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
