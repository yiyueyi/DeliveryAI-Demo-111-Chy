import { useMemo, useState } from 'react'
import {
  ArrowDownToLine,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookCopy,
  BookOpen,
  Library,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Grid2X2,
  History,
  LayoutDashboard,
  List,
  Menu,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react'

type BookStatus = '在馆' | '借出' | '预约'
type Book = {
  id: number
  title: string
  author: string
  code: string
  category: string
  status: BookStatus
  borrower?: string
  due?: string
  cover: string
  mark: string
}

const books: Book[] = [
  { id: 1, title: '百年孤独', author: '加西亚·马尔克斯', code: 'I775.4 / 001', category: '文学', status: '借出', borrower: '林书言', due: '12月08日', cover: 'cover-gold', mark: '百年\n孤独' },
  { id: 2, title: '人类简史', author: '尤瓦尔·赫拉利', code: 'K02 / 018', category: '历史', status: '在馆', cover: 'cover-ink', mark: 'SAPIENS' },
  { id: 3, title: '设计中的设计', author: '原研哉', code: 'J06 / 204', category: '艺术', status: '预约', borrower: '周一鸣', due: '保留至 12月05日', cover: 'cover-paper', mark: '设计\n中的\n设计' },
  { id: 4, title: '月亮与六便士', author: '威廉·萨默塞特·毛姆', code: 'I561 / 092', category: '文学', status: '在馆', cover: 'cover-blue', mark: 'THE MOON\nAND SIXPENCE' },
  { id: 5, title: '中国建筑史', author: '梁思成', code: 'TU-092 / 031', category: '建筑', status: '借出', borrower: '沈清禾', due: '12月12日', cover: 'cover-red', mark: '中国\n建筑史' },
  { id: 6, title: '万物简史', author: '比尔·布莱森', code: 'N09 / 057', category: '科学', status: '在馆', cover: 'cover-teal', mark: 'A SHORT HISTORY\nOF NEARLY EVERYTHING' },
]

const navigation = [
  { label: '概览', icon: LayoutDashboard },
  { label: '图书馆藏', icon: Library, count: '12,680' },
  { label: '借阅管理', icon: BookCopy, count: '24' },
  { label: '读者管理', icon: UsersRound },
  { label: '数据报表', icon: BarChart3 },
]

const statusClass: Record<BookStatus, string> = {
  在馆: 'status available',
  借出: 'status borrowed',
  预约: 'status reserved',
}

export default function App() {
  const [activeNav, setActiveNav] = useState('图书馆藏')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('全部分类')
  const [status, setStatus] = useState<'全部状态' | BookStatus>('全部状态')
  const [view, setView] = useState<'list' | 'grid'>('list')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [selected, setSelected] = useState<Book | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [toast, setToast] = useState('')

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return books.filter((book) => {
      const matchesQuery = !normalized || `${book.title}${book.author}${book.code}`.toLowerCase().includes(normalized)
      const matchesCategory = category === '全部分类' || book.category === category
      const matchesStatus = status === '全部状态' || book.status === status
      return matchesQuery && matchesCategory && matchesStatus
    })
  }, [query, category, status])

  const flash = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  return (
    <div className="library-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><BookOpen size={21} strokeWidth={2.4} /></div>
          <div><strong>拾光书馆</strong><span>LIBRARY</span></div>
        </div>

        <nav className="main-nav" aria-label="主导航">
          <p className="nav-caption">工作台</p>
          {navigation.map(({ label, icon: Icon, count }) => (
            <button
              key={label}
              className={activeNav === label ? 'nav-item active' : 'nav-item'}
              onClick={() => { setActiveNav(label); setSidebarOpen(false); if (label !== '图书馆藏') flash(`${label}模块为演示状态`) }}
            >
              <Icon size={19} /><span>{label}</span>{count && <em>{count}</em>}
            </button>
          ))}
          <p className="nav-caption nav-caption-secondary">系统</p>
          <button className="nav-item" onClick={() => flash('设置面板为演示状态')}><Settings size={19} /><span>系统设置</span></button>
          <button className="nav-item" onClick={() => flash('帮助中心为演示状态')}><CircleHelp size={19} /><span>帮助中心</span></button>
        </nav>

        <div className="sidebar-card">
          <div className="sidebar-card-icon"><Sparkles size={17} /></div>
          <strong>馆藏盘点进行中</strong>
          <p>已完成 8,426 / 12,680 册</p>
          <div className="progress"><span /></div>
          <button onClick={() => flash('正在打开盘点任务')}>查看任务 <ArrowUpRight size={14} /></button>
        </div>

        <div className="profile">
          <div className="avatar">沈</div>
          <div><strong>沈知夏</strong><span>图书管理员</span></div>
          <MoreHorizontal size={18} />
        </div>
      </aside>
      {sidebarOpen && <button className="sidebar-scrim" aria-label="关闭导航" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="打开导航" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <div className="global-search">
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索书名、作者或索书号" aria-label="全局搜索" />
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar-actions">
            <button className="icon-button notification-button" aria-label="通知" onClick={() => setNoticeOpen(!noticeOpen)}><Bell size={19} /><i /></button>
            <button className="quick-borrow" onClick={() => setSelected(books[1])}><ArrowDownToLine size={17} /> 快速借阅</button>
          </div>
          {noticeOpen && (
            <div className="notice-popover">
              <div className="notice-heading"><strong>通知</strong><button onClick={() => setNoticeOpen(false)}><X size={16} /></button></div>
              <div className="notice-row"><span className="notice-dot warning" /><div><strong>3 本图书即将逾期</strong><p>请提醒相关读者及时归还</p></div></div>
              <div className="notice-row"><span className="notice-dot success" /><div><strong>盘点任务已完成 66%</strong><p>二层文学区已完成核验</p></div></div>
            </div>
          )}
        </header>

        <div className="content-wrap">
          <section className="page-heading">
            <div>
              <div className="eyebrow">馆藏中心 <ChevronRight size={13} /> 全部图书</div>
              <h1>图书馆藏</h1>
              <p>管理馆藏信息、借阅状态与图书流转。</p>
            </div>
            <button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={18} /> 录入新书</button>
          </section>

          <section className="stats-grid" aria-label="馆藏数据概览">
            <StatCard icon={<Library size={20} />} label="馆藏总量" value="12,680" trend="较上月 +126" tone="navy" />
            <StatCard icon={<BookOpen size={20} />} label="当前借出" value="3,248" trend="借阅率 25.6%" tone="orange" />
            <StatCard icon={<RotateCcw size={20} />} label="本周归还" value="486" trend="逾期 24 本" tone="green" />
            <StatCard icon={<UserRound size={20} />} label="活跃读者" value="1,892" trend="本月新增 68" tone="purple" />
          </section>

          <section className="catalog-panel">
            <div className="catalog-toolbar">
              <div className="catalog-title"><h2>全部图书</h2><span>{filtered.length ? `共 ${filtered.length} 条当前结果` : '暂无匹配结果'}</span></div>
              <div className="toolbar-actions">
                <label className="select-control"><SlidersHorizontal size={15} /><select value={category} onChange={(e) => setCategory(e.target.value)}><option>全部分类</option><option>文学</option><option>历史</option><option>艺术</option><option>建筑</option><option>科学</option></select><ChevronDown size={14} /></label>
                <label className="select-control"><select value={status} onChange={(e) => setStatus(e.target.value as typeof status)}><option>全部状态</option><option>在馆</option><option>借出</option><option>预约</option></select><ChevronDown size={14} /></label>
                <div className="view-switch" aria-label="视图切换">
                  <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="列表视图"><List size={17} /></button>
                  <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="卡片视图"><Grid2X2 size={16} /></button>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state"><div><Search size={24} /></div><h3>没有找到匹配的图书</h3><p>试试其他关键词，或清除当前筛选条件。</p><button onClick={() => { setQuery(''); setCategory('全部分类'); setStatus('全部状态') }}>清除筛选</button></div>
            ) : view === 'list' ? (
              <BookTable items={filtered} onSelect={setSelected} />
            ) : (
              <BookGrid items={filtered} onSelect={setSelected} />
            )}

            <div className="pagination-bar">
              <span>显示 1–{filtered.length} 条，共 12,680 条</span>
              <div><button disabled><ChevronLeft size={16} /></button><button className="current">1</button><button>2</button><button>3</button><span>…</span><button>423</button><button><ChevronRight size={16} /></button></div>
            </div>
          </section>
        </div>
      </main>

      {selected && <BorrowDialog book={selected} onClose={() => setSelected(null)} onComplete={(message) => { setSelected(null); flash(message) }} />}
      {showAdd && <AddBookDialog onClose={() => setShowAdd(false)} onComplete={() => { setShowAdd(false); flash('新书已录入馆藏') }} />}
      {toast && <div className="toast"><span><Check size={14} /></span>{toast}</div>}
    </div>
  )
}

function StatCard({ icon, label, value, trend, tone }: { icon: React.ReactNode; label: string; value: string; trend: string; tone: string }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><p>{label}</p><strong>{value}</strong><span>{trend}</span></div></article>
}

function BookCover({ book }: { book: Book }) {
  return <div className={`book-cover ${book.cover}`} aria-label={`${book.title}封面`}><span>{book.mark.split('\n').map((line) => <i key={line}>{line}</i>)}</span></div>
}

function BookTable({ items, onSelect }: { items: Book[]; onSelect: (book: Book) => void }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>图书信息</th><th>索书号</th><th>分类</th><th>流通状态</th><th>借阅信息</th><th><span className="sr-only">操作</span></th></tr></thead>
        <tbody>{items.map((book) => <tr key={book.id} onClick={() => onSelect(book)}>
          <td><div className="book-info"><BookCover book={book} /><div><strong>{book.title}</strong><span>{book.author}</span></div></div></td>
          <td><code>{book.code}</code></td><td>{book.category}</td><td><span className={statusClass[book.status]}><i />{book.status}</span></td>
          <td>{book.borrower ? <div className="borrower"><strong>{book.borrower}</strong><span><Clock3 size={12} /> {book.due}</span></div> : <span className="muted">—</span>}</td>
          <td><button className="row-action" onClick={(event) => { event.stopPropagation(); onSelect(book) }} aria-label={`管理${book.title}`}><MoreHorizontal size={19} /></button></td>
        </tr>)}</tbody>
      </table>
    </div>
  )
}

function BookGrid({ items, onSelect }: { items: Book[]; onSelect: (book: Book) => void }) {
  return <div className="book-grid">{items.map((book) => <button className="book-card" key={book.id} onClick={() => onSelect(book)}><BookCover book={book} /><div className="book-card-body"><span className={statusClass[book.status]}><i />{book.status}</span><h3>{book.title}</h3><p>{book.author}</p><footer><code>{book.code}</code><ChevronRight size={16} /></footer></div></button>)}</div>
}

function BorrowDialog({ book, onClose, onComplete }: { book: Book; onClose: () => void; onComplete: (message: string) => void }) {
  const available = book.status === '在馆'
  return <div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="borrow-dialog-title"><button className="modal-scrim" onClick={onClose} aria-label="关闭弹窗" /><div className="modal-card">
    <div className="modal-head"><div><span>{available ? '办理借阅' : '图书详情'}</span><h2 id="borrow-dialog-title">{book.title}</h2></div><button className="icon-button" onClick={onClose}><X size={18} /></button></div>
    <div className="dialog-book"><BookCover book={book} /><div><span className={statusClass[book.status]}><i />{book.status}</span><p>{book.author}</p><code>{book.code}</code></div></div>
    {available ? <div className="form-stack"><label>读者证号<div className="input-shell"><UserRound size={17} /><input defaultValue="RD-2024-0182" /></div></label><label>应还日期<div className="input-shell"><CalendarDays size={17} /><input defaultValue="2026-12-31" type="date" /></div></label></div> : <div className="borrow-detail"><div><span>当前借阅人</span><strong>{book.borrower || '待取预约'}</strong></div><div><span>{book.status === '预约' ? '保留期限' : '应还日期'}</span><strong>{book.due}</strong></div></div>}
    <div className="modal-note"><History size={16} /><span>{available ? '借期 28 天，可在线续借 1 次' : '最近 12 个月共流通 7 次'}</span></div>
    <div className="modal-actions"><button className="secondary-button" onClick={onClose}>取消</button><button className="primary-button" onClick={() => onComplete(available ? `《${book.title}》借阅成功` : `已打开《${book.title}》流通记录`)}>{available ? <><ArrowDownToLine size={17} /> 确认借阅</> : '查看流通记录'}</button></div>
  </div></div>
}

function AddBookDialog({ onClose, onComplete }: { onClose: () => void; onComplete: () => void }) {
  return <div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="add-dialog-title"><button className="modal-scrim" onClick={onClose} aria-label="关闭弹窗" /><form className="modal-card wide" onSubmit={(event) => { event.preventDefault(); onComplete() }}>
    <div className="modal-head"><div><span>馆藏编目</span><h2 id="add-dialog-title">录入新书</h2></div><button type="button" className="icon-button" onClick={onClose}><X size={18} /></button></div>
    <div className="scan-box"><div><BookOpen size={23} /></div><p><strong>扫描 ISBN 快速录入</strong><span>也可以在下方手动填写图书信息</span></p><button type="button" onClick={() => undefined}>开始扫描</button></div>
    <div className="form-grid"><label>书名<input required placeholder="请输入图书名称" /></label><label>作者<input required placeholder="请输入作者" /></label><label>ISBN<input placeholder="978-7-000-00000-0" /></label><label>分类<select defaultValue="文学"><option>文学</option><option>历史</option><option>艺术</option><option>建筑</option><option>科学</option></select></label><label>索书号<input placeholder="系统可自动生成" /></label><label>馆藏位置<select defaultValue="二层 A 区"><option>二层 A 区</option><option>二层 B 区</option><option>三层阅览区</option></select></label></div>
    <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>取消</button><button className="primary-button" type="submit"><Plus size={17} /> 保存并入库</button></div>
  </form></div>
}
