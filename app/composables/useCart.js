export const useCart = () => {
  const cart = useState('cart', () => [])

  function addToCart(item) {
    const existing = cart.value.find(i => i.name === item.name)
    if (existing) {
      existing.qty++
    } else {
      cart.value.push({ ...item, qty: 1 })
    }
  }

  function removeFromCart(name) {
    cart.value = cart.value.filter(i => i.name !== name)
  }

  function increaseQty(name) {
    const item = cart.value.find(i => i.name === name)
    if (item) item.qty++
  }

  function decreaseQty(name) {
    const item = cart.value.find(i => i.name === name)
    if (item) {
      item.qty--
      if (item.qty <= 0) removeFromCart(name)
    }
  }

  function clearCart() {
  cart.value = []
  }

  const totalItems = computed(() =>
    cart.value.reduce((sum, i) => sum + i.qty, 0)
  )

  const totalPrice = computed(() =>
    cart.value.reduce((sum, i) => sum + i.price * i.qty, 0)
  )

  return { cart, addToCart, removeFromCart, increaseQty, decreaseQty, clearCart, totalItems, totalPrice }
}