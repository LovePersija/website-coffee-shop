<template>
    <section class="bg-[#f5f1ea] py-20">
      <div class="max-w-6xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">Menu Favorit</h2>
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
            name="Mocha Frappe"
            :price="28000"
            image="mocha-frappe.jpg"
            description="Perpaduan kopi, cokelat, dan es krim yang creamy."
          />
        </div>
        <div class="text-center mt-10">
          <Button to="/menu">Lihat Semua Menu</Button>
        </div>
      </div>
    </section>
</template>