<template>
  <div class="friends-page">

    <h1 class="friends-title">Friends</h1>

    <!-- список друзей -->
    <div class="friends-list">

      <div v-for="f in friends" :key="f.id" class="friend-card">

        <img :src="f.avatar" />

        <div class="friend-info">
          <h3>{{ f.name }}</h3>
          <p>Watching: {{ f.movie }}</p>
        </div>

        <button class="btn-invite">Invite</button>

      </div>

    </div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      friends: [
        {
          id: 1,
          name: "Alex",
          avatar: "https://i.pravatar.cc/100?img=1",
          movie: "Avatar"
        },
        {
          id: 2,
          name: "Mia",
          avatar: "https://i.pravatar.cc/100?img=2",
          movie: "Mario"
        },
        {
          id: 3,
          name: "John",
          avatar: "https://i.pravatar.cc/100?img=3",
          movie: "Scream"
        }
      ]
    };
  }
};
</script>