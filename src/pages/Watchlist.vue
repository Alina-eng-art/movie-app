<template>
  <div class="watch-page">

    <h1>My Watchlist</h1>

    <!-- ПУСТО -->
    <div v-if="movies.length === 0" class="watch-empty">
      <p>😢 Your watchlist is empty</p>
      <span>Add movies to see them here</span>
    </div>

    <!-- ЕСТЬ ФИЛЬМЫ -->
    <div v-else class="watchlist-grid">
  <div
    v-for="m in movies"
    :key="m.id"
    class="watchlist-card"
    @click="goToMovie(m.id)"
  >
    <img :src="m.img" />
    <p>{{ m.title }}</p>
  </div>
</div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const movies = ref([]);

const load = () => {
  const data = JSON.parse(localStorage.getItem("watchlist")) || [];
  movies.value = data;
};

const goToMovie = (id) => {
  router.push(`/movie/${id}`);
};

onMounted(load);
</script>
