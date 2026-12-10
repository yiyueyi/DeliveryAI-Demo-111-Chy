import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Cake,
  Camera,
  Check,
  ChevronRight,
  Clock3,
  HeartHandshake,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
  Video,
  X,
} from 'lucide-react'
import { HeroPot, LogoMark } from './art'
import { EmberField } from './EmberField'
import { MenuSection } from './MenuSection'
import { ReserveSection } from './ReserveSection'
import { brandStats, heroStats, marqueeWords, navLinks, services, timeline } from './content'
import {
  useBodyLock,
  usePrefersReducedMotion,
  useReveal,
  useScrolled,
  useScrollProgress,
  useScrollSpy,
} from './hooks'

const sectionIds = navLinks.map((link) => link.id)

export default function Site() {
  const reducedMotion = usePrefersReducedMotion()
  const scrolled = useScrolled(24)
  const showToTop = useScrolled(720)
  const activeSection = useScrollSpy(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef<number | undefined>(undefined)
  const progressRef = useRef<HTMLSpanElement>(null)

  useReveal(reducedMotion)
  useBodyLock(menuOpen)
  useScrollProgress(progressRef)

  const notify = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2800)
  }, [])

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <a className="nav-brand" href="#top" aria-label="海底捞 · 回到顶部">
          <LogoMark className="nav-logo" />
          <span className="nav-brand-text">
            <strong>海底捞</strong>
            <em>HAIDILAO</em>
          </span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'is-active' : ''}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="btn btn-primary btn-sm nav-cta" href="#reserve">
            预约就餐
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label="打开导航菜单"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-head">
          <span className="nav-brand">
            <LogoMark className="nav-logo" />
            <span className="nav-brand-text">
              <strong>海底捞</strong>
              <em>HAIDILAO</em>
            </span>
          </span>
          <button type="button" className="mobile-menu-close" aria-label="关闭导航菜单" onClick={closeMenu}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <nav className="mobile-menu-links" aria-label="移动端主导航">
          {navLinks.map((link, index) => (
            <a key={link.id} href={`#${link.id}`} onClick={closeMenu} style={{ '--d': `${index * 60}ms` } as CSSProperties}>
              <span>0{index + 1}</span>
              {link.label}
              <ChevronRight size={20} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <a className="btn btn-primary mobile-menu-cta" href="#reserve" onClick={closeMenu}>
          预约就餐
          <ArrowRight size={17} aria-hidden="true" />
        </a>
        <p className="mobile-menu-foot">一起捞，才热闹。</p>
      </div>

      <main id="main">
        <Hero reducedMotion={reducedMotion} />

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {marqueeWords.map((word) => (
                  <span key={`${group}-${word}`}>
                    {word}
                    <i>·</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Story />
        <MenuSection />
        <Services />
        <ReserveSection notify={notify} />
      </main>

      <Footer notify={notify} />

      <button
        type="button"
        className={`to-top ${showToTop ? '' : 'is-hidden'}`}
        aria-label="回到顶部"
        onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>

      <div className="toast-region" role="status" aria-live="polite">
        {toast && (
          <div className="toast">
            <Check size={16} aria-hidden="true" />
            {toast}
          </div>
        )}
      </div>
    </>
  )
}

function Hero({ reducedMotion }: { reducedMotion: boolean }) {
  const heroRef = useRef<HTMLElement>(null)
  const artRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion) return
    const hero = heroRef.current
    const art = artRef.current
    if (!hero || !art) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)))
        art.style.setProperty('--hero-parallax', `${(progress * 38).toFixed(1)}px`)
      })
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const onPointerMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      art.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`)
      art.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`)
    }
    const resetTilt = () => {
      art.style.setProperty('--tilt-x', '0deg')
      art.style.setProperty('--tilt-y', '0deg')
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    if (finePointer) {
      hero.addEventListener('pointermove', onPointerMove)
      hero.addEventListener('pointerleave', resetTilt)
    }
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (finePointer) {
        hero.removeEventListener('pointermove', onPointerMove)
        hero.removeEventListener('pointerleave', resetTilt)
      }
      cancelAnimationFrame(frame)
    }
  }, [reducedMotion])

  return (
    <section id="top" className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-glow hero-glow-a" />
        <span className="hero-glow hero-glow-b" />
        <span className="hero-grid" />
      </div>
      <EmberField reducedMotion={reducedMotion} />

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow" data-reveal>
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            HAIDILAO · 海底捞火锅
          </p>
          <h1 id="hero-title" className="hero-title" data-reveal style={{ '--d': '80ms' } as CSSProperties}>
            一锅沸腾
            <br />
            <span className="gold-text">四海欢聚</span>
          </h1>
          <p className="hero-lead" data-reveal style={{ '--d': '160ms' } as CSSProperties}>
            从四川简阳的一口铜锅，到全球千店的热气升腾。用一锅好汤、一群真诚的人，把每一次相聚，都煮成值得记住的夜晚。
          </p>
          <div className="hero-actions" data-reveal style={{ '--d': '240ms' } as CSSProperties}>
            <a className="btn btn-primary btn-lg" href="#reserve">
              立即预约
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost btn-lg" href="#menu">
              探索招牌菜单
              <ChevronRight size={17} aria-hidden="true" />
            </a>
          </div>
          <dl className="hero-stats" data-reveal style={{ '--d': '320ms' } as CSSProperties}>
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-art" ref={artRef} aria-hidden="true">
          <div className="hero-art-parallax">
            <div className="hero-art-tilt">
              <HeroPot className="hero-pot-svg" />
            </div>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#story" aria-label="向下滚动，查看品牌故事">
        <span>向下滚动 · 开锅</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}

function Story() {
  return (
    <section id="story" className="section story-section" aria-labelledby="story-title">
      <span className="section-ghost" aria-hidden="true">
        沸
      </span>
      <div className="container story-grid">
        <div className="story-copy">
          <p className="eyebrow" data-reveal>
            BRAND STORY · 品牌故事
          </p>
          <h2 id="story-title" data-reveal>
            把服务，做成
            <br />
            <span className="gold-text">火锅之外的招牌。</span>
          </h2>
          <p data-reveal>
            1994 年，海底捞从四川简阳的四张桌子起步。我们相信，火锅不只是味道，更是围炉而坐的热闹与放松。
          </p>
          <p data-reveal>
            三十多年来，从等位时的一杯酸梅汤、一副美甲，到生日时全场一起唱起的歌，海底捞把“让人开心”这件事，做成了一门认真的手艺。
          </p>
          <blockquote className="story-quote" data-reveal>
            <Sparkles size={20} aria-hidden="true" />
            <p>“顾客满意，是我们唯一的标准。”</p>
            <cite>海底捞 · 服务信条</cite>
          </blockquote>
          <div className="story-stats" data-reveal>
            {brandStats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <ol className="timeline" data-reveal>
          {timeline.map((item) => (
            <li key={item.year}>
              <time>{item.year}</time>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Services() {
  const iconMap = {
    care: HeartHandshake,
    party: Users,
    birthday: Cake,
  } as const

  return (
    <section id="services" className="section services-section" aria-labelledby="services-title">
      <span className="section-ghost" aria-hidden="true">
        宴
      </span>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            SERVICE · 服务亮点
          </p>
          <h2 id="services-title" data-reveal>
            在海底捞，服务是
            <br />
            <span className="gold-text">锅底之外的底味。</span>
          </h2>
          <p className="section-lead" data-reveal>
            锅底负责好味道，服务负责好心情。等位、落座、开涮、庆生，每一个环节都有人悄悄在意。
          </p>
        </header>

        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.id]
            return (
              <article
                key={service.id}
                className="service-card"
                data-reveal
                style={{ '--d': `${index * 90}ms` } as CSSProperties}
              >
                <span className="service-icon">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <p className="service-sub">{service.subtitle}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>
                      <Check size={14} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="service-band" data-reveal>
          <p>“服务不是标准动作，是把客人放在心上的本能。”</p>
        </div>
      </div>
    </section>
  )
}

function Footer({ notify }: { notify: (message: string) => void }) {
  const socials = [
    { label: '微信公众号', icon: MessageCircle },
    { label: '微博', icon: AtSign },
    { label: '抖音', icon: Video },
    { label: '小红书', icon: Camera },
  ]

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="nav-brand" href="#top" aria-label="海底捞 · 回到顶部">
              <LogoMark className="nav-logo" />
              <span className="nav-brand-text">
                <strong>海底捞</strong>
                <em>HAIDILAO</em>
              </span>
            </a>
            <p>
              一起捞，才热闹。
              <br />
              把每一次相聚，都煮成一锅热气腾腾的好时光。
            </p>
            <div className="footer-social" aria-label="社交入口（演示）">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <button
                    key={social.label}
                    type="button"
                    aria-label={`${social.label}（演示入口）`}
                    onClick={() => notify(`${social.label}为演示入口，暂未接入真实账号`)}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </div>

          <nav className="footer-col" aria-label="页脚导航">
            <h3>探索</h3>
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-col">
            <h3>联系我们</h3>
            <p>
              <Phone size={14} aria-hidden="true" />
              客服热线 400-000-0000（演示）
            </p>
            <p>
              <MapPin size={14} aria-hidden="true" />
              全国 1000+ 门店，见上方门店列表
            </p>
            <p>
              <Clock3 size={14} aria-hidden="true" />
              服务时间 10:00 – 22:00
            </p>
            <p>
              <AtSign size={14} aria-hidden="true" />
              hello@haidilao-demo.example
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 海底捞品牌概念演示 · 本页面为前端演示，非海底捞官方站点。</p>
          <p>不接入真实预约 / 支付 / 会员系统</p>
        </div>
      </div>
    </footer>
  )
}
