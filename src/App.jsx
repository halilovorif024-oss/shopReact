import { useEffect, useMemo, useState } from 'react'
import './App.css'

const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value)

function StarIcon({ filled }) {
  return (
    <svg
      className={`h-3.5 w-3.5 ${filled ? 'text-[#2E6B4F]' : 'text-[#D6D4CE]'}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

function Rating({ value }) {
  const rounded = Math.round(value)
  return (
    <div className="flex items-center gap-1.5" aria-label={`Рейтинг ${value.toFixed(1)} из 5`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <StarIcon key={n} filled={n <= rounded} />
        ))}
      </div>
      <span className="text-[13px] tabular-nums text-[#6A6862]">{value.toFixed(1)}</span>
    </div>
  )
}

function ProductCard({ item, onBuy, onChangeQuantity, quantity = 0 }) {
  const oldPrice = item.discountPercentage
    ? item.price / (1 - item.discountPercentage / 100)
    : null

  const inCart = quantity > 0

  return (
    <article className="group flex h-full flex-col border border-[#E3E1DB] bg-white transition-colors duration-200 hover:border-[#B9CFC3]">
      <div className="relative bg-[#F3F2EE] px-6 pt-6 pb-4">
        {item.discountPercentage > 0 && (
          <span className="absolute left-4 top-4 inline-flex items-center bg-[#2E6B4F] px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white">
            −{Math.round(item.discountPercentage)}%
          </span>
        )}
        {inCart && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 bg-white/95 px-2.5 py-1 text-[11px] font-medium tracking-[0.02em] text-[#2E6B4F] ring-1 ring-[#D6E6DD]">
            <svg className="h-3 w-3" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10.5l4 4 8-8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            В корзине
          </span>
        )}
        <div className="aspect-[4/4] overflow-hidden">
          <img
            src={item.thumbnail}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 py-5">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A7A72]">
          {item.category.replace(/-/g, ' ')}
        </p>
        <h2 className="font-display text-[22px] leading-[1.2] tracking-[-0.01em] text-[#1E1E1C]">
          {item.title}
        </h2>
        <p className="mt-3 text-[14px] leading-[1.7] text-[#6A6862] [display:-webkit-box] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden">
          {item.description}
        </p>

        <div className="mt-4">
          <Rating value={item.rating} />
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div className="flex flex-col">
            {oldPrice && (
              <span className="text-[13px] text-[#9A9892] line-through decoration-[#CFCBC3]">
                {formatPrice(oldPrice)}
              </span>
            )}
            <span className="text-[22px] font-semibold leading-none tracking-[-0.01em] text-[#1E1E1C]">
              {formatPrice(item.price)}
            </span>
          </div>
          {inCart ? (
            <div
              className="inline-flex items-center border border-[#C9DDD1] bg-[#EAF2ED]"
              aria-label={`Количество ${item.title}: ${quantity}`}
            >
              <button
                type="button"
                onClick={() => onChangeQuantity(item.id, -1)}
                className="inline-flex h-10 w-9 items-center justify-center text-[18px] text-[#24543E] transition-colors hover:bg-[#DDEBE4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                aria-label={`Убрать один ${item.title} из корзины`}
              >
                −
              </button>
              <span className="min-w-7 text-center text-[14px] font-semibold tabular-nums text-[#1E1E1C]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => onBuy(item)}
                className="inline-flex h-10 w-9 items-center justify-center text-[18px] text-[#24543E] transition-colors hover:bg-[#DDEBE4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                aria-label={`Добавить ещё один ${item.title} в корзину`}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onBuy(item)}
              className="inline-flex items-center gap-2 bg-[#2E6B4F] px-4 py-2.5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#24543E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F] active:bg-[#1D4433]"
              aria-label={`Купить ${item.title}`}
            >
              <span>Купить</span>
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

function SkeletonCard() {
  return (
    <div className="flex h-full flex-col border border-[#E3E1DB] bg-white" aria-hidden="true">
      <div className="aspect-[4/4] animate-pulse bg-[#ECEAE6]" />
      <div className="flex flex-1 flex-col gap-3 px-5 py-5">
        <div className="h-2.5 w-20 animate-pulse rounded-full bg-[#E8E6E1]" />
        <div className="h-6 w-3/4 animate-pulse rounded-full bg-[#E3E1DB]" />
        <div className="mt-1 space-y-2">
          <div className="h-3 w-full animate-pulse rounded-full bg-[#ECEAE6]" />
          <div className="h-3 w-5/6 animate-pulse rounded-full bg-[#ECEAE6]" />
        </div>
        <div className="mt-auto flex items-end justify-between pt-8">
          <div className="h-7 w-20 animate-pulse rounded-full bg-[#E3E1DB]" />
          <div className="h-10 w-28 animate-pulse bg-[#DCE8E2]" />
        </div>
      </div>
    </div>
  )
}

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')
  const [cart, setCart] = useState({})
  const [notice, setNotice] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  )
  const cartTotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const product = products.find((p) => p.id === Number(id))
        return sum + (product ? product.price * qty : 0)
      }, 0),
    [cart, products],
  )

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({
          product: products.find((p) => p.id === Number(id)),
          quantity: qty,
        }))
        .filter((entry) => entry.product),
    [cart, products],
  )

  const handleBuy = (product) => {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }))
    setNotice(`${product.title} добавлен в корзину`)
  }

  const changeQuantity = (id, delta) => {
    setCart((prev) => {
      const next = { ...prev }
      const value = (next[id] || 0) + delta
      if (value <= 0) {
        delete next[id]
      } else {
        next[id] = value
      }
      return next
    })
  }

  const removeFromCart = (id) => {
    setCart((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  useEffect(() => {
    if (!cartOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setCartOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cartOpen])

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(null), 2200)
    return () => clearTimeout(t)
  }, [notice])

  const loadProducts = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('https://dummyjson.com/products?limit=24')
      if (!res.ok) throw new Error('Не удалось загрузить товары')
      const data = await res.json()
      setProducts(data.products || [])
    } catch (e) {
      console.error(e)
      setError('Не удалось загрузить каталог. Проверьте подключение и попробуйте ещё раз.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)))
    return unique.sort((a, b) => a.localeCompare(b))
  }, [products])

  const visibleProducts = useMemo(() => {
    let list = [...products]

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      )
    }

    if (category !== 'all') {
      list = list.filter((p) => p.category === category)
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'name':
        list.sort((a, b) => a.title.localeCompare(b.title))
        break
      default:
        break
    }

    return list
  }, [products, query, category, sort])

  const activeFilters = (query.trim() ? 1 : 0) + (category !== 'all' ? 1 : 0)

  const resetFilters = () => {
    setQuery('')
    setCategory('all')
    setSort('featured')
  }

  return (
    <div className="app min-h-screen bg-[#F8F7F4] text-[#1E1E1C]">
      <header className="border-b border-[#E3E1DB] bg-[#F8F7F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
          <div className="flex items-baseline gap-3">
            <span className="inline-block h-2.5 w-2.5 self-center rounded-full bg-[#2E6B4F]" aria-hidden="true" />
            <span className="font-display text-[22px] leading-none tracking-[-0.02em] text-[#1E1E1C] sm:text-[26px]">
              Лавка
            </span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <p className="hidden text-[13px] tracking-[0.01em] text-[#6A6862] sm:block sm:text-[14px]">
              Товары на каждый день
            </p>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2.5 border border-[#DCDAD4] bg-white px-3 py-2 text-[14px] text-[#1E1E1C] transition-colors hover:border-[#2E6B4F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
              aria-label={`Открыть корзину: ${cartCount} ${cartCount === 1 ? 'товар' : 'товаров'}`}
              aria-haspopup="dialog"
            >
              <svg className="h-[18px] w-[18px] text-[#2E6B4F]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 8V6a6 6 0 1 1 12 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M3.5 8h17l-1 12.5a1 1 0 0 1-1 .9H5.5a1 1 0 0 1-1-.9L3.5 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <span className="hidden text-[#6A6862] sm:inline">Корзина</span>
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#EAF2ED] px-1.5 py-0.5 text-[12px] font-semibold tabular-nums text-[#2E6B4F]">
                {cartCount}
              </span>
              {cartCount > 0 && (
                <span className="hidden border-l border-[#E3E1DB] pl-2.5 text-[13px] font-medium tabular-nums text-[#1E1E1C] md:inline">
                  {formatPrice(cartTotal)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="page-enter mx-auto max-w-[1440px] px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12">
        <div className="mb-10 flex flex-col gap-6 border-b border-[#E3E1DB] pb-8 sm:mb-12 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2E6B4F]">
              Каталог товаров
            </p>
            <h1 className="font-display text-[40px] leading-[0.95] tracking-[-0.03em] text-[#1E1E1C] sm:text-[56px] lg:text-[72px]">
              Простые вещи
              <span className="block text-[#7A8F84]">для&nbsp;хорошего дня</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#6A6862] sm:text-[16px]">
              Подборка товаров с понятными ценами и честными описаниями. Выбирайте то, что действительно пригодится.
            </p>
          </div>

          <div className="flex items-end gap-6 lg:pb-2">
            <div className="min-w-[96px]">
              <p className="text-[12px] uppercase tracking-[0.12em] text-[#7A7A72]">В каталоге</p>
              <p className="mt-1 font-display text-[32px] leading-none tracking-[-0.02em] text-[#1E1E1C]">
                {loading ? '—' : products.length}
              </p>
            </div>
            <div className="hidden h-12 w-px bg-[#DCDAD4] sm:block" aria-hidden="true" />
            <div className="hidden min-w-[96px] sm:block">
              <p className="text-[12px] uppercase tracking-[0.12em] text-[#7A7A72]">Показано</p>
              <p className="mt-1 font-display text-[32px] leading-none tracking-[-0.02em] text-[#1E1E1C]">
                {loading ? '—' : visibleProducts.length}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:flex-1 lg:items-end lg:gap-5">
            <label className="flex flex-col gap-2 lg:min-w-[280px] lg:flex-1 lg:max-w-[420px]">
              <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A6862]">Поиск</span>
              <div className="relative">
                <svg className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#8A8882]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm10 2-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Название или описание"
                  className="h-12 w-full border border-[#D8D6D0] bg-white pl-11 pr-4 text-[15px] text-[#1E1E1C] placeholder:text-[#A5A29B] outline-none transition-colors focus:border-[#2E6B4F] focus:ring-1 focus:ring-[#2E6B4F]"
                />
              </div>
            </label>

            <label className="flex flex-col gap-2 lg:w-[240px]">
              <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A6862]">Категория</span>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-12 w-full appearance-none border border-[#D8D6D0] bg-white px-4 pr-10 text-[15px] text-[#1E1E1C] outline-none transition-colors focus:border-[#2E6B4F] focus:ring-1 focus:ring-[#2E6B4F]"
                >
                  <option value="all">Все категории</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c.replace(/-/g, ' ')}
                    </option>
                  ))}
                </select>
                <svg className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A6862]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </label>

            <label className="flex flex-col gap-2 sm:col-span-2 lg:col-span-1 lg:w-[220px]">
              <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A6862]">Сортировка</span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="h-12 w-full appearance-none border border-[#D8D6D0] bg-white px-4 pr-10 text-[15px] text-[#1E1E1C] outline-none transition-colors focus:border-[#2E6B4F] focus:ring-1 focus:ring-[#2E6B4F]"
                >
                  <option value="featured">По умолчанию</option>
                  <option value="price-asc">Сначала дешевле</option>
                  <option value="price-desc">Сначала дороже</option>
                  <option value="rating">По рейтингу</option>
                  <option value="name">По названию</option>
                </select>
                <svg className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A6862]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </label>
          </div>

          {activeFilters > 0 && !loading && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-12 items-center gap-2 self-start border border-transparent px-1 text-[14px] text-[#6A6862] underline decoration-[#CFCBC3] underline-offset-4 transition-colors hover:text-[#1E1E1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F] lg:self-end"
            >
              Сбросить фильтры
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#E8EBE7] px-1.5 py-0.5 text-[11px] font-medium text-[#2E6B4F] no-underline">
                {activeFilters}
              </span>
            </button>
          )}
        </div>

        {error && (
          <div className="mb-8 flex flex-col gap-4 border border-[#E6D6D2] bg-[#FBF6F5] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6" role="alert">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#F0E0DC] text-[13px] font-semibold text-[#9A4A3A]">!</span>
              <div>
                <p className="text-[15px] font-medium text-[#1E1E1C]">Не удалось загрузить товары</p>
                <p className="mt-1 text-[14px] leading-[1.7] text-[#6A6862]">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={loadProducts}
              className="inline-flex h-11 items-center justify-center self-start border border-[#2E6B4F] px-5 text-[14px] font-medium text-[#2E6B4F] transition-colors hover:bg-[#2E6B4F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F] sm:self-auto"
            >
              Попробовать снова
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4" aria-label="Загрузка товаров">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : !error && visibleProducts.length === 0 ? (
          <div className="border border-[#E3E1DB] bg-white px-6 py-14 text-center sm:px-10 sm:py-20">
            <p className="font-display text-[28px] tracking-[-0.02em] text-[#1E1E1C] sm:text-[34px]">Ничего не нашлось</p>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-[1.75] text-[#6A6862]">
              Попробуйте изменить запрос или выбрать другую категорию.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-7 inline-flex h-11 items-center justify-center bg-[#2E6B4F] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#24543E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
            >
              Показать все товары
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visibleProducts.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onBuy={handleBuy}
                onChangeQuantity={changeQuantity}
                quantity={cart[item.id] || 0}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-[#E3E1DB]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-6 text-[13px] text-[#7A7A72] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Лавка — демонстрационный каталог</p>
          <p>
            Данные:{' '}
            <a
              href="https://dummyjson.com/"
              target="_blank"
              rel="noreferrer"
              className="text-[#5F5E58] underline decoration-[#CFCBC3] underline-offset-4 transition-colors hover:text-[#1E1E1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
            >
              dummyjson.com
            </a>
          </p>
        </div>
      </footer>

      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-5 sm:bottom-6">
        <div
          className={`pointer-events-auto inline-flex max-w-md items-center gap-3 border border-[#CFE0D6] bg-white px-4 py-3 text-[14px] text-[#1E1E1C] shadow-[0_8px_24px_rgba(30,30,28,0.08)] transition-all duration-200 ${
            notice ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#EAF2ED] text-[#2E6B4F]">
            <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10.5l4 4 8-8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="leading-snug">{notice || 'Товар добавлен в корзину'}</span>
        </div>
      </div>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Корзина">
          <div
            className="absolute inset-0 bg-[#1E1E1C]/45"
            onClick={() => setCartOpen(false)}
            aria-hidden="true"
          />
          <div className="relative ml-auto flex h-full w-full max-w-[420px] flex-col bg-[#F8F7F4] shadow-[-8px_0_32px_rgba(30,30,28,0.12)]">
            <div className="flex items-center justify-between border-b border-[#E3E1DB] px-5 py-5 sm:px-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E6B4F]">Ваши покупки</p>
                <h2 className="font-display text-[28px] leading-none tracking-[-0.02em] text-[#1E1E1C]">
                  Корзина
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#DCDAD4] text-[#6A6862] transition-colors hover:border-[#2E6B4F] hover:text-[#1E1E1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                aria-label="Закрыть корзину"
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E9EDE9] text-[#2E6B4F]">
                  <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 8V6a6 6 0 1 1 12 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M3.5 8h17l-1 12.5a1 1 0 0 1-1 .9H5.5a1 1 0 0 1-1-.9L3.5 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="mt-5 font-display text-[26px] tracking-[-0.02em] text-[#1E1E1C]">Корзина пуста</p>
                <p className="mt-2 text-[14px] leading-[1.7] text-[#6A6862]">
                  Добавьте товары из каталога — они появятся здесь.
                </p>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="mt-7 inline-flex h-11 items-center justify-center bg-[#2E6B4F] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#24543E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                >
                  Перейти к товарам
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5 sm:px-6">
                  {cartItems.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="relative flex gap-4 border border-[#E3E1DB] bg-white p-3"
                    >
                      <div className="flex h-20 w-20 flex-none items-center justify-center bg-[#F3F2EE]">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <p className="truncate text-[14px] font-medium text-[#1E1E1C]" title={product.title}>
                          {product.title}
                        </p>
                        <p className="mt-0.5 text-[12px] uppercase tracking-[0.08em] text-[#8A8882]">
                          {product.category.replace(/-/g, ' ')}
                        </p>
                        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                          <div className="inline-flex items-center border border-[#DCDAD4]">
                            <button
                              type="button"
                              onClick={() => changeQuantity(product.id, -1)}
                              className="inline-flex h-8 w-8 items-center justify-center text-[16px] text-[#6A6862] transition-colors hover:bg-[#F3F2EE] hover:text-[#1E1E1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                              aria-label={`Уменьшить количество ${product.title}`}
                            >
                              −
                            </button>
                            <span className="min-w-7 text-center text-[13px] font-medium tabular-nums text-[#1E1E1C]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => changeQuantity(product.id, 1)}
                              className="inline-flex h-8 w-8 items-center justify-center text-[16px] text-[#6A6862] transition-colors hover:bg-[#F3F2EE] hover:text-[#1E1E1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                              aria-label={`Увеличить количество ${product.title}`}
                            >
                              +
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="text-[15px] font-semibold tabular-nums text-[#1E1E1C]">
                              {formatPrice(product.price * quantity)}
                            </p>
                            {quantity > 1 && (
                              <p className="text-[11px] text-[#9A9892]">
                                {formatPrice(product.price)} / шт.
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center text-[#9A9892] transition-colors hover:text-[#9A4A3A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                        aria-label={`Удалить ${product.title} из корзины`}
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                          <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E3E1DB] bg-white px-5 py-5 sm:px-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[14px] text-[#6A6862]">Итого</span>
                    <span className="font-display text-[28px] tracking-[-0.02em] text-[#1E1E1C]">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-[#9A9892]">
                    {cartCount} {cartCount === 1 ? 'товар' : cartCount < 5 ? 'товара' : 'товаров'}
                  </p>
                  <div className="mt-5 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setCartOpen(false)}
                      className="inline-flex h-12 flex-1 items-center justify-center border border-[#D8D6D0] text-[14px] font-medium text-[#6A6862] transition-colors hover:border-[#2E6B4F] hover:text-[#2E6B4F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                    >
                      Продолжить покупки
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotice('Оформление заказа скоро будет доступно')}
                      className="inline-flex h-12 flex-1 items-center justify-center bg-[#2E6B4F] text-[14px] font-medium text-white transition-colors hover:bg-[#24543E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B4F]"
                    >
                      Оформить заказ
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
