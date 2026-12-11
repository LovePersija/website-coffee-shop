<template>
  <div class="max-w-4xl mx-auto px-4 py-10 min-h-[60vh]">
    <h1 class="text-3xl font-bold text-gray-900 mb-8">Keranjang Belanja</h1>

    <!-- Keranjang Kosong -->
    <div v-if="cart.length === 0" class="text-center text-gray-500 py-20">
      <p class="mb-4">Keranjang kamu masih kosong.</p>
      <Button to="/menu">Lihat Menu</Button>
    </div>

    <!-- Isi Keranjang -->
    <div v-else class="space-y-4">
      <div
        v-for="item in cart"
        :key="item.name"
        class="flex items-center justify-between bg-white rounded-xl shadow-sm p-4"
      >
        <!-- Info Produk -->
        <div class="flex items-center gap-4">
          <img :src="item.image" :alt="item.name" class="w-16 h-16 object-cover rounded-lg" />
          <div>
            <h3 class="font-semibold text-gray-900">{{ item.name }}</h3>
            <p class="text-sm text-gray-500">Rp{{ item.price.toLocaleString('id-ID') }}</p>
          </div>
        </div>

        <!-- Kontrol Jumlah -->
        <div class="flex items-center gap-3">
          <button
            @click="decreaseQty(item.name)"
            class="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
          >
            −
          </button>
          <span class="w-6 text-center font-medium">{{ item.qty }}</span>
          <button
            @click="increaseQty(item.name)"
            class="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
          >
            +
          </button>

          <span class="w-24 text-right font-semibold text-amber-800">
            Rp{{ (item.price * item.qty).toLocaleString('id-ID') }}
          </span>

          <button
            @click="removeFromCart(item.name)"
            class="text-red-500 text-sm ml-2 hover:underline"
          >
            Hapus
          </button>
        </div>
      </div>

      <!-- Ringkasan Total -->
      <div class="bg-white rounded-xl shadow-sm p-6 mt-8">
        <div class="flex justify-between items-center text-lg mb-2">
          <span class="text-gray-600">Total Item</span>
          <span class="font-medium">{{ totalItems }}</span>
        </div>
        <div class="flex justify-between items-center text-xl font-bold border-t pt-4">
          <span class="text-gray-900">Total Bayar</span>
          <span class="text-amber-800">Rp{{ totalPrice.toLocaleString('id-ID') }}</span>
        </div>

        <Button class="w-full mt-6" @click="showCheckout = true">Checkout</Button>
      </div>
    </div>

    <!-- Modal Konfirmasi Checkout -->
    <Modal v-model="showCheckout" title="Konfirmasi Checkout">
      <p class="text-gray-600 mb-6">
        Total pesanan kamu <strong>Rp{{ totalPrice.toLocaleString('id-ID') }}</strong>
        untuk {{ totalItems }} item. Lanjutkan checkout?
      </p>
      <div class="flex gap-3 justify-end">
        <Button variant="outline" @click="showCheckout = false">Batal</Button>
        <Button @click="handleCheckout">Ya, Checkout</Button>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const { cart, removeFromCart, increaseQty, decreaseQty, totalItems, totalPrice, clearCart } = useCart()

const showCheckout = ref(false)

function handleCheckout() {
  // Nanti bisa dihubungkan ke proses pembayaran/API
  alert('Pesanan berhasil dibuat! Terima kasih sudah berbelanja.')
  clearCart()
  showCheckout.value = false
}
</script>