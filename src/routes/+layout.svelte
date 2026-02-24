<script lang="ts">
  import './layout.css';
</script>

<nav class="bg-red-600 text-white">
  <div class="mx-auto max-w-5xl px-6 py-6">
    <h1 class="text-4xl font-semibold">
      The Met Inventory Pages
    </h1>

    <div class="mt-4 flex gap-6 text-sm font-semibold">
      <a href="/">Home</a>
      <a href="/wheat-field">Wheat Field with Cypresses</a>
      <a href="/washington">Washington Crossing the Delaware</a>
    </div>
  </div>
</nav>

<main class="mx-auto max-w-5xl px-6">
  <slot />
</main>