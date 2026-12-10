import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { DishArt } from './art'
import { dishCategories, dishCategoryLabel, dishes, type Dish, type DishCategory } from './content'
import { useBodyLock, usePrefersReducedMotion, useReveal } from './hooks'

type Filter = 'all' | DishCategory

export function MenuSection() {
  const reducedMotion = usePrefersReducedMotion()
  const [filter, setFilter] = useState<Filter>('all')
  const [selected, setSelected] = useState<Dish | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useReveal(reducedMotion, [filter])
  useBodyLock(Boolean(selected))

  const filtered = useMemo(
    () => (filter === 'all' ? dishes : dishes.filter((dish) => dish.category === filter)),
    [filter],
  )

  const counts = useMemo(
    () => ({
      all: dishes.length,
      broth: dishes.filter((dish) => dish.category === 'broth').length,
      dish: dishes.filter((dish) => dish.category === 'dish').length,
      set: dishes.filter((dish) => dish.category === 'set').length,
    }),
    [],
  )

  useEffect(() => {
    if (!selected) return
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null)
        triggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  const openDish = (dish: Dish, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setSelected(dish)
  }

  const closeDish = () => {
    setSelected(null)
    triggerRef.current?.focus()
  }

  return (
    <section id="menu" className="section menu-section" aria-labelledby="menu-title">
      <span className="section-ghost" aria-hidden="true">
        锅
      </span>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            SIGNATURE · 招牌之选
          </p>
          <h2 id="menu-title" data-reveal>
            一锅入魂，<span className="gold-text">百味皆欢</span>
          </h2>
          <p className="section-lead" data-reveal>
            从牛油麻辣到番茄浓汤，从捞派毛肚到生日惊喜。每一道，都是围炉而坐的理由。
          </p>
        </header>

        <div className="menu-tabs" role="group" aria-label="菜品分类筛选" data-reveal>
          {dishCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
              <span>{counts[category.id]}</span>
            </button>
          ))}
        </div>

        <div className="dish-grid" id="dish-grid" aria-live="polite">
          {filtered.map((dish, index) => (
            <article
              key={dish.id}
              className="dish-card"
              data-reveal
              style={{ '--d': `${Math.min(index, 4) * 70}ms` } as CSSProperties}
            >
              <div className="dish-card-art">
                <DishArt kind={dish.kind} />
              </div>
              {dish.badge && <span className="dish-badge">{dish.badge}</span>}
              <p className="dish-category">{dishCategoryLabel[dish.category]}</p>
              <h3>{dish.name}</h3>
              <p className="dish-desc">{dish.description}</p>
              <div className="dish-tags">
                {dish.tags.map((tag) => (
                  <em key={tag}>{tag}</em>
                ))}
              </div>
              <button
                type="button"
                className="dish-card-link"
                onClick={(event) => openDish(dish, event.currentTarget)}
                aria-label={`查看${dish.name}详情`}
              >
                了解详情
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
        <p className="menu-note" data-reveal>
          * 菜品插画与信息为品牌概念演示，实际供应以门店为准。
        </p>
      </div>

      {selected && (
        <div className="modal-layer">
          <button className="modal-scrim" type="button" aria-label="关闭菜品详情" onClick={closeDish} />
          <div className="dish-dialog" role="dialog" aria-modal="true" aria-labelledby="dish-dialog-title">
            <button ref={closeRef} type="button" className="dialog-close" aria-label="关闭菜品详情" onClick={closeDish}>
              <X size={18} aria-hidden="true" />
            </button>
            <div className="dialog-art">
              <DishArt kind={selected.kind} />
            </div>
            <div className="dialog-body">
              <p className="dialog-eyebrow">{dishCategoryLabel[selected.category]}</p>
              <h3 id="dish-dialog-title">{selected.name}</h3>
              <p className="dialog-desc">{selected.description}</p>
              <div className="dialog-pairing">
                <h4>推荐搭配</h4>
                <ul>
                  {selected.pairing.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <a className="btn btn-primary" href="#reserve" onClick={closeDish}>
                预约品尝
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <p className="dialog-note">演示内容，仅用于品牌官网概念展示。</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
