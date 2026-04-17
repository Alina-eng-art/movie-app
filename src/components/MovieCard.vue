<template>
  <div class="card-movie" @click="goToMovie">
    <img :src="imageUrl" />
    <p>{{ movie.title }}</p>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const props = defineProps({
  movie: Object
});

const router = useRouter();

const imageUrl = `https://image.tmdb.org/t/p/w500${props.movie.poster_path}`;

const goToMovie = () => {
  router.push(`/movie/${props.movie.id}`);
};
</script>
