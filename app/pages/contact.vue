<template>
  <section class="bg-[#faf8f1] py-20">
    <div class="max-w-6xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-2 inline-block border-b-4 border-gray-900 pb-2">
          Hubungi Kami
        </h2>
        <p class="text-gray-600 mt-6 max-w-xl mx-auto">
          Ada pertanyaan, saran, atau mau reservasi tempat? Kirim pesan ke kami,
          tim kami akan segera membalas.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-md p-8 space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nama</label>
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="Nama lengkap kamu"
              class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="email@contoh.com"
              class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
            <textarea
              v-model="form.message"
              required
              rows="5"
              placeholder="Tulis pesan kamu di sini..."
              class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-800 resize-none"
            ></textarea>
          </div>

          <Button type="submit" class="w-full">Kirim Pesan</Button>

          <p v-if="submitted" class="text-green-600 text-sm text-center">
            Pesan kamu berhasil terkirim! Kami akan segera menghubungi kamu.
          </p>
        </form>

        <!-- Info Kontak -->
        <div class="space-y-8">
          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Alamat</h3>
            <p class="text-gray-600">Jl. Kopi Nikmat No. 123, Bandung, Jawa Barat</p>
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Jam Operasional</h3>
            <p class="text-gray-600">Senin - Jumat: 08.00 - 22.00</p>
            <p class="text-gray-600">Sabtu - Minggu: 09.00 - 23.00</p>
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Kontak</h3>
            <p class="text-gray-600">Telepon: (022) 1234-5678</p>
            <p class="text-gray-600">Email: hello@coffeeshop.com</p>
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Sosial Media</h3>
            <div class="flex gap-4 text-amber-800 font-medium">
              <a href="#" class="hover:underline">Instagram</a>
              <a href="#" class="hover:underline">Facebook</a>
              <a href="#" class="hover:underline">TikTok</a>
            </div>
          </div>

          <!-- Placeholder Peta -->
            <div class="w-full h-56 rounded-xl overflow-hidden">
                <iframe
                src="//www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7921.369516829717!2d107.6109777935791!3d-6.928232999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e900405710e3%3A0x8d359beadd2d9620!2sDAKOFFE%20Coffee%20and%20Bistro!5e0!3m2!1sid!2sid!4v1790677028270!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  message: ''
})

const submitted = ref(false)

function handleSubmit() {
  // sementara cuma tampil pesan sukses, belum terhubung ke backend/email
  console.log('Form submitted:', form.value)
  submitted.value = true
  form.value = { name: '', email: '', message: '' }
}
</script>