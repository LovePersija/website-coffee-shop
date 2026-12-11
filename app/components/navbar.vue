<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
      <!-- Logo -->
      <NuxtLink to="/" class="text-xl font-bold text-black-800 font-serif">
        DAKOFFE 
      </NuxtLink>

      <!-- Menu Desktop -->
      <ul class="hidden md:flex gap-6 text-gray-700 font-medium">
        <li><NuxtLink to="/" class="group relative inline-flex items-center justify-center p-2 rounded-lg transition-all duration-300 hover:bg-amber-800 hover:text-white">Home</NuxtLink></li>
        <li><NuxtLink to="/menu" class="group relative inline-flex items-center justify-center p-2 rounded-lg transition-all duration-300 hover:bg-amber-800 hover:text-white">Menu</NuxtLink></li>
        <li><NuxtLink to="/about" class="group relative inline-flex items-center justify-center p-2 rounded-lg transition-all duration-300 hover:bg-amber-800 hover:text-white">About</NuxtLink></li>
        <li><NuxtLink to="/contact" class="group relative inline-flex items-center justify-center p-2 rounded-lg transition-all duration-300 hover:bg-amber-800 hover:text-white">Contact</NuxtLink></li>
        <li>
            <NuxtLink to="/cart" class="relative flex items-center justify-center hover:text-amber-800">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-10 w-8">
            <path d="M2 3a1 1 0 0 1 1-1h1.5a1 1 0 0 1 .98.804L5.94 5H21a1 1 0 0 1 .96 1.28l-2 7A1 1 0 0 1 19 14H8a1 1 0 0 1-.96-.72L4.62 4H3a1 1 0 0 1-1-1Zm4.3 4 1.72 6h9.99l1.43-5H6.3ZM9 20a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/>
            </svg>
            <span v-if="totalItems > 0" class="absolute -top-2 -right-2 bg-amber-800 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center leading-none">
            {{ totalItems }}
            </span>
            </NuxtLink>
        </li>
      </ul>

      <!-- Tombol Hamburger (Mobile) -->
      <button @click="isOpen = !isOpen" class="md:hidden text-gray-700">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>

    <!-- Menu Mobile -->
    <ul v-if="isOpen" class="md:hidden flex flex-col gap-4 px-4 pb-4 text-gray-700 font-medium">
      <li><NuxtLink to="/" @click="isOpen = false">Home</NuxtLink></li>
      <li><NuxtLink to="/menu" @click="isOpen = false">Menu</NuxtLink></li>
      <li><NuxtLink to="/about" @click="isOpen = false">About</NuxtLink></li>
      <li><NuxtLink to="/contact" @click="isOpen = false">Contact</NuxtLink></li>
    </ul>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
const isOpen = ref(false)
const { totalItems } = useCart()
</script>