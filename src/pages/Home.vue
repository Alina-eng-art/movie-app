<template>
  <div class="home-page">

    <!-- TOPBAR -->
    <div class="home-topbar">
      <div class="home-arrows">
        <span @click="$router.back()">‹</span>
        <span @click="$router.forward()">›</span>
      </div>

      <div class="home-search">
        <input
          type="text"
          placeholder="Search..."
          v-model="search"
          @input="handleSearch"
        />

        <!-- 🔥 ТОЛЬКО ЭТО ДОБАВИЛ -->
        <svg class="search-icon" viewBox="0 0 24 24" @click="handleSearch">
          <circle cx="11" cy="11" r="7"></circle>
          <line x1="16" y1="16" x2="21" y2="21"></line>
        </svg>
      </div>
    </div>

    <!-- HERO -->
    <div class="home-hero" :style="bgStyle">
      <div class="home-hero-content">
        <div class="home-hero-left">

          <h1>{{ featured?.title }}</h1>

          <p class="home-desc">
            {{ featured?.overview }}
          </p>

          <div class="home-actions">
            <button class="home-watch" @click="goToMovie(featured.id)">
              ▶ Watch
            </button>

            <button class="btn-add" @click="addToWatchlist(featured)">
              <svg viewBox="0 0 24 24">
                <path d="M12 5V19M5 12H19"/>
              </svg>
            </button>
          </div>

        </div>
      </div>
    </div>

    <!-- CONTINUE -->
    <div class="home-section">
      <h2>Continue Watching</h2>

      <div class="home-grid">
        <div
          v-for="m in filteredMovies"
          :key="m.id"
          class="home-big-card"
          @click="goToMovie(m.id)"
        >
          <img :src="img(m.backdrop_path)" />
        </div>
      </div>
    </div>

    <!-- POPULAR -->
    <div class="home-section">
      <h2>Popular</h2>

      <div class="home-grid">
        <div v-for="m in filteredMovies" :key="m.id" class="card-movie">

          <img
            :src="img(m.poster_path)"
            @click="goToMovie(m.id)"
          />

          <p>{{ m.title }}</p>

          <button class="btn-add" @click="addToWatchlist(m)">
            <svg viewBox="0 0 24 24">
              <path d="M12 5V19M5 12H19"/>
            </svg>
          </button>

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
      movies: [],
      filteredMovies: [],
      featured: null,
      user: null,
      search: ""
    };
  },

  async mounted() {
    const saved = localStorage.getItem("user");

    if (!saved) {
      this.$router.push("/login");
      return;
    }

    this.user = JSON.parse(saved);

    const data = await getPopular();
    this.movies = data;
    this.filteredMovies = data;
    this.featured = data[0];
  },

  methods: {
    img(path) {
      return `https://image.tmdb.org/t/p/w500${path}`;
    },

    goToMovie(id) {
      if (!id) return;
      this.$router.push(`/movie/${id}`);
    },

    addToWatchlist(movie) {
      if (!movie) return;

      const list = JSON.parse(localStorage.getItem("watchlist")) || [];

      const exists = list.find((m) => m.id === movie.id);
      if (exists) return;

      list.push({
        id: movie.id,
        title: movie.title,
        img: this.img(movie.poster_path)
      });

      localStorage.setItem("watchlist", JSON.stringify(list));

      console.log("Добавлено:", movie.title);
    },

    handleSearch() {
      const q = this.search.toLowerCase();

      this.filteredMovies = this.movies.filter(m =>
        m.title.toLowerCase().includes(q)
      );
    }
  },

  computed: {
    bgStyle() {
      if (!this.featured?.backdrop_path) return {};
      return {
        backgroundImage: `url(https://image.tmdb.org/t/p/original${this.featured.backdrop_path})`
      };
    }
  }
};
</script>
