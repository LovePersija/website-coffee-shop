<template>
  <section class="bg-amber-50 py-20">
    <div class="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
      <!-- Teks -->
      <div class="flex-1 text-center md:text-left">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Nikmati Kopi Terbaik <br class="hidden md:block" />
          di Setiap Cangkir
        </h1>
        <p class="text-gray-600 text-lg mb-8">
          Racikan kopi pilihan dengan biji berkualitas tinggi,
          disajikan langsung dari hati untukmu.
        </p>
        <div class="flex justify-center md:justify-start gap-4">
          <Button to="/menu">Lihat Menu</Button>
          <Button to="/about" variant="outline">Tentang Kami</Button>
        </div>
      </div>

      <!-- Gambar -->
      <div class="flex-1">
        <img src="~/assets/hero-coffee.jpg" alt="Hero Coffee"
          class="rounded-2xl shadow-lg w-full h-auto object-cover" />
      </div>
    </div>
  </section>
</template>