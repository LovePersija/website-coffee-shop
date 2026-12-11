<template>
  <div class="max-w-6xl mx-auto px-4 py-10">
    <h1 class="text-3xl font-bold text-gray-900 mb-8 text-center">MENU KAMI</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <ProductCard
        name="Americano"
        :price="20000"
        image="americano.jpg"
        description="Espresso murni dengan air panas, rasa kopi yang kuat."
      />
      <ProductCard
        name="Cappuccino"
        :price="25000"
        image="Cappucino.jpg"
        description="Espresso dengan susu berbusa lembut, klasik dan nikmat."
      />
      <ProductCard
        name="Iced Latte"
        :price="22000"
        image="latte.jpg"
        description="minuman kopi dingin yang dibuat dari campuran espresso, susu cair segar, dan es batu"
      />
      <ProductCard
        name="Mocha Frappe"
        :price="28000"
        image="mocha-frappe.jpg"
        description="Perpaduan kopi, cokelat, dan es krim yang creamy."
      />
      <ProductCard
        name="Matcha Latte"
        :price="24000"
        image="matcha-latte.jpg"
        description="minuman yang terbuat dari bubuk teh hijau halus asal Jepang dari tanaman Camellia sinensis."
      />

      <ProductCard
        name="Red Velvet"
        :price="30000"
        image="red-velvet.jpg"
        description="Perpaduan unik antara rasa cokelat lembut, vanila, dan manis susu yang khas."
      />
    </div>
  </div>
</template>