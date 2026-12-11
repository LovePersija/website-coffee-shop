<template>
  <section class="bg-[#faf8f1] py-20 relative overflow-hidden">
    <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <!-- Teks -->
      <div class="text-center md:text-left">
        <h2 class="text-3xl font-bold text-gray-900 mb-2 inline-block border-b-4 border-gray-900 pb-2">
          Our Story
        </h2>
        <p class="text-gray-700 text-lg leading-relaxed mt-6 mb-8 text-justify hyphens-auto">
          "Bagi kami, kopi adalah sebuah perjalanan panjang yang patut dihargai.
          Cerita kami dimulai dari ketertarikan mendalam pada bagaimana sebuah
          biji kecil bisa menghasilkan kompleksitas rasa yang luar biasa. Kami
          berkeliling, bermitra langsung dengan petani lokal, dan memastikan
          hanya biji kopi terbaik yang dipanggang dan diseduh di bar kami.
          Dari tanah tempat ia ditanam hingga tetes terakhir di cangkirmu,
          kami mendedikasikan waktu dan ketelitian dalam setiap prosesnya.
          Ini bukan sekadar minuman, ini adalah bentuk penghormatan kami
          terhadap seni meracik kopi."
        </p>
        <Button to="/">Discover Our Markets</Button>
      </div>

      <!-- Gambar Bertingkat -->
      <div class="flex justify-center items-end gap-4">
        <img :src="story1" alt="Farmer 1" class="w-1/3 h-64 object-cover rounded-2xl shadow-md" />
        <img :src="story2" alt="Farmer 2" class="w-1/3 h-80 object-cover rounded-2xl shadow-md -mt-10" />
        <img :src="story3" alt="Farmer 3" class="w-1/3 h-64 object-cover rounded-2xl shadow-md" />
      </div>
    </div>
  </section>
</template>

<script setup>
import story1 from '~/assets/story1.jpg'
import story2 from '~/assets/story2.jpg'
import story3 from '~/assets/story3.jpg'
</script>