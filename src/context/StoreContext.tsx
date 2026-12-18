import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ADDON_SERVICES, PRODUCTS } from '../data/catalog'

export interface CartItem {
  key: string
  productId: string
  slug: string
  name: string
  image: string
  imageFilter?: string
  colorName: string
  configLabel: string
  simLabel?: string
  unitCashPrice: number
  unitRegularPrice: number
  quantity: number
  addonIds: string[]
}

export interface AppliedTradeIn {
  deviceLabel: string
  deviceValue: number
  ibigBonus: number
  totalDiscount: number
}

export interface ToastMessage {
  id: number
  title: string
  subtitle?: string
  actionLabel?: string
  onAction?: () => void
}

interface StoreContextValue {
  cart: CartItem[]
  cartCount: number
  cartCashSubtotal: number
  cartRegularSubtotal: number
  addonsTotal: number
  favorites: string[]
  tradeIn: AppliedTradeIn | null
  useUdsBonus: boolean
  isCartDrawerOpen: boolean
  isSearchOpen: boolean
  isMenuOpen: boolean
  toast: ToastMessage | null
  addToCart: (item: Omit<CartItem, 'key' | 'quantity'>, openDrawer?: boolean) => void
  quickAddProduct: (productId: string) => void
  updateQuantity: (key: string, delta: number) => void
  removeFromCart: (key: string) => void
  toggleAddonInCart: (key: string, addonId: string) => void
  clearCart: () => void
  toggleFavorite: (productId: string) => void
  clearFavorites: () => void
  applyTradeIn: (tradeIn: AppliedTradeIn | null) => void
  setUseUdsBonus: (val: boolean) => void
  setCartDrawerOpen: (val: boolean) => void
  setSearchOpen: (val: boolean) => void
  setMenuOpen: (val: boolean) => void
  showToast: (msg: Omit<ToastMessage, 'id'>) => void
  dismissToast: () => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

const CART_STORAGE_KEY = 'ibig_store_v2_cart'
const FAV_STORAGE_KEY = 'ibig_store_v2_fav'
const TRADEIN_STORAGE_KEY = 'ibig_store_v2_tradein'

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAV_STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [tradeIn, setTradeIn] = useState<AppliedTradeIn | null>(() => {
    try {
      const raw = localStorage.getItem(TRADEIN_STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const [useUdsBonus, setUseUdsBonus] = useState(false)
  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false)
  const [isSearchOpen, setSearchOpen] = useState(false)
  const [isMenuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // ignore
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // ignore
    }
  }, [favorites])

  useEffect(() => {
    try {
      if (tradeIn) {
        localStorage.setItem(TRADEIN_STORAGE_KEY, JSON.stringify(tradeIn))
      } else {
        localStorage.removeItem(TRADEIN_STORAGE_KEY)
      }
    } catch {
      // ignore
    }
  }, [tradeIn])

  const showToast = (msg: Omit<ToastMessage, 'id'>) => {
    const id = Date.now()
    setToast({ ...msg, id })
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current))
    }, 3200)
  }

  const dismissToast = () => setToast(null)

  const addToCart = (
    item: Omit<CartItem, 'key' | 'quantity'>,
    openDrawer = false
  ) => {
    const key = [
      item.productId,
      item.colorName,
      item.configLabel,
      item.simLabel ?? '',
    ].join('|')

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.key === key)
      if (idx >= 0) {
        const updated = [...prev]
        const mergedAddons = Array.from(
          new Set([...updated[idx].addonIds, ...item.addonIds])
        )
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + 1,
          addonIds: mergedAddons,
        }
        return updated
      }
      return [...prev, { ...item, key, quantity: 1 }]
    })

    if (openDrawer) {
      setCartDrawerOpen(true)
    } else {
      showToast({
        title: `${item.name} в корзине`,
        subtitle: `${item.colorName} · ${item.configLabel}`,
        actionLabel: 'Открыть',
        onAction: () => setCartDrawerOpen(true),
      })
    }
  }

  const quickAddProduct = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId)
    if (!product) return
    const firstColor = product.colors[0]
    const firstConfig = product.configs[0]
    const firstSim = product.simOptions?.[0]

    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.shortName,
      image: firstColor.image,
      imageFilter: firstColor.imageFilter,
      colorName: firstColor.name,
      configLabel: firstConfig.label,
      simLabel: firstSim?.label,
      unitCashPrice:
        product.cashPrice + firstConfig.cashDelta + (firstSim?.cashDelta ?? 0),
      unitRegularPrice:
        product.regularPrice +
        firstConfig.regularDelta +
        (firstSim?.regularDelta ?? 0),
      addonIds: [],
    })
  }

  const updateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key))
  }

  const toggleAddonInCart = (key: string, addonId: string) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item
        const exists = item.addonIds.includes(addonId)
        return {
          ...item,
          addonIds: exists
            ? item.addonIds.filter((id) => id !== addonId)
            : [...item.addonIds, addonId],
        }
      })
    )
  }

  const clearCart = () => setCart([])

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId)
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
      const prod = PRODUCTS.find((p) => p.id === productId)
      if (!exists && prod) {
        showToast({
          title: `${prod.shortName} в избранном`,
          subtitle: 'Все сохранённые товары в ♥ сверху',
        })
      }
      return next
    })
  }

  const clearFavorites = () => setFavorites([])

  const applyTradeIn = (value: AppliedTradeIn | null) => {
    setTradeIn(value)
    if (value) {
      showToast({
        title: `Trade-in применён: −${new Intl.NumberFormat('ru-RU').format(value.totalDiscount)} ₽`,
        subtitle: value.deviceLabel,
      })
    }
  }

  const totals = useMemo(() => {
    let cartCount = 0
    let cartCashSubtotal = 0
    let cartRegularSubtotal = 0
    let addonsTotal = 0

    for (const item of cart) {
      cartCount += item.quantity
      cartCashSubtotal += item.unitCashPrice * item.quantity
      cartRegularSubtotal += item.unitRegularPrice * item.quantity
      for (const addonId of item.addonIds) {
        const addon = ADDON_SERVICES.find((a) => a.id === addonId)
        if (addon) addonsTotal += addon.price
      }
    }

    return { cartCount, cartCashSubtotal, cartRegularSubtotal, addonsTotal }
  }, [cart])

  return (
    <StoreContext.Provider
      value={{
        cart,
        ...totals,
        favorites,
        tradeIn,
        useUdsBonus,
        isCartDrawerOpen,
        isSearchOpen,
        isMenuOpen,
        toast,
        addToCart,
        quickAddProduct,
        updateQuantity,
        removeFromCart,
        toggleAddonInCart,
        clearCart,
        toggleFavorite,
        clearFavorites,
        applyTradeIn,
        setUseUdsBonus,
        setCartDrawerOpen,
        setSearchOpen,
        setMenuOpen,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
