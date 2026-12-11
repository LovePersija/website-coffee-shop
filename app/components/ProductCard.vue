<template>
  <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
    <img :src="resolvedImage" :alt="name" class="w-full h-48 object-cover" />

    <div class="p-4">
      <h3 class="text-lg font-semibold text-gray-900">{{ name }}</h3>
      <p class="text-sm text-gray-500 mt-1 line-clamp-2">{{ description }}</p>

      <div class="flex items-center justify-between mt-4">
        <span class="text-amber-800 font-bold text-lg">
          Rp{{ price.toLocaleString('id-ID') }}
        </span>
        <Button size="sm" @click="showModal = true">Tambah</Button>
      </div>
    </div>

    <!-- Modal: konfirmasi pesanan-->
    <Modal v-model="showModal" title="Konfirmasi Pesanan">
      <p class="text-gray-600 mb-6">
        Tambahkan <strong>{{ name }}</strong> seharga
        Rp{{ price.toLocaleString('id-ID') }} ke pesananmu?
      </p>
      <div class="flex gap-3 justify-end">
        <Button variant="outline" @click="showModal = false">Batal</Button>
        <Button @click="confirmOrder">Ya, Lanjutkan</Button>
      </div>
    </Modal>
  </div>
</template>


<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true }, // cukup nama file, misal "americano.jpg"
  description: { type: String, default: '' }
})
const { addToCart } = useCart()
const showModal = ref(false)

function confirmOrder() {
  // proses order di sini
  addToCart({ name: props.name, price: props.price, image: resolvedImage.value })
  showModal.value = false
}

// Ambil semua gambar di folder assets sekaligus
const images = import.meta.glob('~/assets/*.{jpg,png,jpeg}', { eager: true, import: 'default' })
// Cocokkan nama file yang dikirim lewat prop dengan gambar yang ada
const resolvedImage = computed(() => {
  const match = Object.entries(images).find(([path]) => path.endsWith(props.image))
  return match ? match[1] : ''
})
</script>