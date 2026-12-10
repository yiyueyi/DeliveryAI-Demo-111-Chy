import { useMemo, useState, type FormEvent } from 'react'
import { ArrowRight, CalendarDays, Check, Clock3, MapPin, Phone, UserRound, Users } from 'lucide-react'
import { cities, guestOptions, stores, timeSlots, type Store } from './content'
import { usePrefersReducedMotion, useReveal } from './hooks'

interface Booking {
  store: Store
  date: string
  time: string
  guests: string
  name: string
}

interface FieldErrors {
  name?: string
  phone?: string
  date?: string
}

function toISO(date: Date): string {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

function formatDateCN(iso: string): string {
  const [, month, day] = iso.split('-')
  return `${Number(month)} 月 ${Number(day)} 日`
}

export function ReserveSection({ notify }: { notify: (message: string) => void }) {
  const reducedMotion = usePrefersReducedMotion()
  useReveal(reducedMotion)

  const [city, setCity] = useState<string>(cities[0])
  const [storeId, setStoreId] = useState(stores[0].id)
  const [date, setDate] = useState(() => toISO(addDays(new Date(), 1)))
  const [time, setTime] = useState('18:30')
  const [guests, setGuests] = useState(guestOptions[2])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [booking, setBooking] = useState<Booking | null>(null)

  const minDate = useMemo(() => toISO(new Date()), [])
  const cityStores = useMemo(() => stores.filter((store) => store.city === city), [city])
  const selectedStore = stores.find((store) => store.id === storeId) ?? cityStores[0]

  const chooseCity = (nextCity: string) => {
    setCity(nextCity)
    const first = stores.find((store) => store.city === nextCity)
    if (first) setStoreId(first.id)
  }

  const chooseStore = (id: string) => {
    const store = stores.find((item) => item.id === id)
    if (!store) return
    setStoreId(store.id)
    setCity(store.city)
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FieldErrors = {}
    if (!name.trim()) nextErrors.name = '请填写预约人姓名'
    if (!/^1[3-9]\d{9}$/.test(phone.trim())) nextErrors.phone = '请输入 11 位中国大陆手机号'
    if (!date) nextErrors.date = '请选择到店日期'
    setErrors(nextErrors)

    if (nextErrors.name) {
      document.getElementById('booking-name')?.focus()
      return
    }
    if (nextErrors.phone) {
      document.getElementById('booking-phone')?.focus()
      return
    }
    if (nextErrors.date) {
      document.getElementById('booking-date')?.focus()
      return
    }

    setBooking({ store: selectedStore, date, time, guests, name: name.trim() })
    notify('预约已提交（演示），期待与你相见')
  }

  const resetBooking = () => {
    setBooking(null)
    setName('')
    setPhone('')
    setErrors({})
  }

  return (
    <section id="reserve" className="section reserve-section" aria-labelledby="reserve-title">
      <span className="section-ghost" aria-hidden="true">
        聚
      </span>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            RESERVE · 门店与预约
          </p>
          <h2 id="reserve-title" data-reveal>
            找到离你最近的<span className="gold-text">一锅热气</span>
          </h2>
          <p className="section-lead" data-reveal>
            选一座城、一家店、一个时间。剩下的，交给沸腾的汤底和热情的伙伴。
          </p>
        </header>

        <div className="reserve-grid">
          <div className="store-panel" data-reveal>
            <div className="city-tabs" role="group" aria-label="选择城市">
              {cities.map((item) => (
                <button key={item} type="button" aria-pressed={city === item} onClick={() => chooseCity(item)}>
                  {item}
                </button>
              ))}
            </div>
            <div className="store-heading">
              <h3>{city} · 精选门店</h3>
              <span>{cityStores.length} 家门店可选</span>
            </div>
            <div className="store-list">
              {cityStores.map((store) => (
                <button
                  key={store.id}
                  type="button"
                  className="store-card"
                  aria-pressed={selectedStore.id === store.id}
                  onClick={() => chooseStore(store.id)}
                >
                  <span className="store-open">
                    <i aria-hidden="true" />
                    营业中
                  </span>
                  <strong>{store.name}</strong>
                  <span className="store-meta">
                    <span>
                      <MapPin size={13} aria-hidden="true" />
                      {store.address}
                    </span>
                    <span>
                      <Clock3 size={13} aria-hidden="true" />
                      {store.hours}
                    </span>
                  </span>
                  <span className="store-tags">
                    {store.tags.map((tag) => (
                      <em key={tag}>{tag}</em>
                    ))}
                  </span>
                </button>
              ))}
            </div>
            <p className="store-note">* 门店信息为演示数据，不构成真实门店指引。</p>
          </div>

          <div className="booking-card" data-reveal>
            {booking ? (
              <div className="booking-success" role="status">
                <span className="success-icon">
                  <Check size={26} aria-hidden="true" />
                </span>
                <h3>预约已提交</h3>
                <p>
                  已为你在 <strong>{booking.store.name}</strong> 预留桌位。到店报预约姓名即可入座。
                </p>
                <div className="booking-summary">
                  <div>
                    <span>到店时间</span>
                    <strong>
                      {formatDateCN(booking.date)} {booking.time}
                    </strong>
                  </div>
                  <div>
                    <span>就餐人数</span>
                    <strong>{booking.guests}</strong>
                  </div>
                  <div>
                    <span>预约人</span>
                    <strong>{booking.name}</strong>
                  </div>
                  <div>
                    <span>门店地址</span>
                    <strong>{booking.store.address}</strong>
                  </div>
                </div>
                <p className="booking-demo">这是演示预约，不会产生真实订单，也不会保存任何信息。</p>
                <button type="button" className="btn btn-ghost" onClick={resetBooking}>
                  再约一桌
                </button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={submit} noValidate>
                <div className="booking-head">
                  <h3>预约就餐</h3>
                  <span className="booking-badge">前端演示</span>
                </div>

                <div className="form-grid">
                  <div className="field field-full">
                    <label htmlFor="booking-store">选择门店</label>
                    <select id="booking-store" value={storeId} onChange={(event) => chooseStore(event.target.value)}>
                      {cities.map((item) => (
                        <optgroup key={item} label={item}>
                          {stores
                            .filter((store) => store.city === item)
                            .map((store) => (
                              <option key={store.id} value={store.id}>
                                {store.name}
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="booking-date">
                      <CalendarDays size={13} aria-hidden="true" />
                      到店日期
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      min={minDate}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'booking-date-error' : undefined}
                      onChange={(event) => setDate(event.target.value)}
                    />
                    {errors.date && (
                      <span className="field-error" id="booking-date-error" role="alert">
                        {errors.date}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-time">
                      <Clock3 size={13} aria-hidden="true" />
                      到店时间
                    </label>
                    <select id="booking-time" value={time} onChange={(event) => setTime(event.target.value)}>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field field-full">
                    <label htmlFor="booking-guests">
                      <Users size={13} aria-hidden="true" />
                      就餐人数
                    </label>
                    <select id="booking-guests" value={guests} onChange={(event) => setGuests(event.target.value)}>
                      {guestOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="booking-name">
                      <UserRound size={13} aria-hidden="true" />
                      预约人
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      placeholder="怎么称呼你"
                      value={name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      onChange={(event) => setName(event.target.value)}
                    />
                    {errors.name && (
                      <span className="field-error" id="booking-name-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-phone">
                      <Phone size={13} aria-hidden="true" />
                      手机号
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={11}
                      placeholder="11 位手机号"
                      value={phone}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                      onChange={(event) => setPhone(event.target.value.replace(/\D/g, ''))}
                    />
                    {errors.phone && (
                      <span className="field-error" id="booking-phone-error" role="alert">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary booking-submit">
                  确认预约
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
                <p className="booking-demo">演示预约：提交后不会产生真实预订，也不会保存任何信息。</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
