<template>
  <div v-if="movie" class="details-page">

    <div class="details-overlay">

      <!-- ОСНОВА -->
      <div class="details-container">

        <img :src="img(movie.poster_path)" class="details-poster" />

        <div class="details-info">
          <h1>{{ movie.title }}</h1>

          <p class="details-desc">{{ movie.overview }}</p>

          <div class="details-rating">⭐ {{ movie.vote_average }}</div>

          <button class="details-watch" @click="openPlayer">
            ▶ Смотреть
          </button>
        </div>

      </div>

      <!-- 🎬 ПЛЕЕР -->
      <div v-if="showPlayer" class="player-modal">
     <div class="player-content">

      <!-- ❌ КРЕСТИК -->
      <button class="close-btn" @click="showPlayer = false">✖</button>

      <!-- 🔥 КНОПКИ СЕРВЕРОВ -->
      <div class="server-buttons">
        <button 
          v-for="(s, i) in servers" 
          :key="i"
          :class="{ active: currentServer === i }"
          @click="currentServer = i"
        >
          Server {{ i + 1 }}
         </button>
      </div>

        <!-- 🎬 ПЛЕЕР -->
        <iframe
          :src="servers[currentServer]"
          frameborder="0"
          allowfullscreen
        ></iframe>

        </div>
      </div>

      <!-- 🔥 ТРЕЙЛЕР -->
      <div v-if="videoKey" class="trailer-block">
        <h2>Trailer</h2>

        <iframe
          :src="`https://www.youtube.com/embed/${videoKey}`"
          frameborder="0"
          allowfullscreen
        ></iframe>
      </div>

      <!-- 🎥 ПОХОЖИЕ -->
      <div class="similar-block">
        <h2>Similar films</h2>

        <div class="similar-grid">
          <div
            v-for="m in similar"
            :key="m.id"
            class="similar-card"
            @click="goToMovie(m.id)"
          >
            <img :src="img(m.poster_path)" />
            <p>{{ m.title }}</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api } from "../services/api";

const route = useRoute();
const router = useRouter();

const movie = ref(null);
const videoKey = ref("");
const similar = ref([]);
const showPlayer = ref(false);

/* загрузка */
const getMovie = async () => {
  const id = route.params.id;

  const res = await api.get(`/movie/${id}`);
  movie.value = res.data;

  const videos = await api.get(`/movie/${id}/videos`);
  videoKey.value = videos.data.results[0]?.key || "";

  const sim = await api.get(`/movie/${id}/similar`);
  similar.value = sim.data.results;
};

/* картинка */
const img = (p) => `https://image.tmdb.org/t/p/w500${p}`;

/* открыть плеер */
const openPlayer = () => {
  showPlayer.value = true;
};

/* переход */
const goToMovie = (id) => {
  router.push(`/movie/${id}`);
  location.reload();
};

const currentServer = ref(0);

const servers = ref([
  `https://vidsrc.me/embed/movie/${route.params.id}`,
  `https://autoembed.cc/embed/movie/${route.params.id}`,
  `https://multiembed.mov/?video_id=${route.params.id}&tmdb=1`,
]);

onMounted(getMovie);
</script>
