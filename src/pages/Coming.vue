<template>
<div class="coming-page">

<h1 class="coming-title">Coming soon</h1>

<div class="coming-list">

<div v-for="m in movies" :key="m.id" class="coming-card">

<img :src="img(m.backdrop_path)" />

<div class="coming-info">
  <h2>{{ m.title }}</h2>

  <p>{{ m.overview }}</p>

  <div class="coming-actions">
    <button class="btn-remind" @click="addToWatchlist(m)">
      Remind me
    </button>
    <button class="btn-info" @click="goToMovie(m.id)">Info</button>
  </div>
</div>

</div>

</div>

</div>
</template>

<script>
import { getPopular } from "../services/api";

export default {
  data() {
    return {
      movies: []
    };
  },

  async mounted() {
    const data = await getPopular();
    this.movies = data.slice(0, 6);
  },

  methods: {
    img(path) {
      return `https://image.tmdb.org/t/p/w780${path}`;
    },

    goToMovie(id) {
      this.$router.push(`/movie/${id}`);
    },

    // ✅ ВОТ СЮДА НАДО БЫЛО
    addToWatchlist(movie) {
  const list = JSON.parse(localStorage.getItem("watchlist")) || [];

  const exists = list.find((m) => m.id === movie.id);
  if (exists) return;

  list.push({
    id: movie.id,
    title: movie.title,
    img: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
  });

  localStorage.setItem("watchlist", JSON.stringify(list));

  console.log("Добавлено:", movie.title);
}

  }
};
</script>
