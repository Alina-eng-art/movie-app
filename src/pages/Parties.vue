<template>
  <div class="parties-page">

    <h1 class="parties-title">Parties</h1>

    <!-- создать комнату -->
    <div class="create-party">
      <input v-model="roomName" placeholder="Room name..." />
      <button @click="createParty">Create</button>
    </div>

    <!-- список комнат -->
    <div class="party-list">

      <div v-for="p in parties" :key="p.id" class="party-card">

        <div class="party-info">
          <h3>{{ p.name }}</h3>
          <p>{{ p.users }} watching</p>
        </div>

        <button class="btn-join" @click="joinParty(p)">
          Join
        </button>

      </div>

    </div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      roomName: "",
      parties: [
        { id: 1, name: "Avatar Night", users: 3 },
        { id: 2, name: "Horror Party", users: 5 },
        { id: 3, name: "Mario Fun", users: 2 }
      ]
    };
  },

  methods: {
    createParty() {
      if (!this.roomName) return;

      this.parties.push({
        id: Date.now(),
        name: this.roomName,
        users: 1
      });

      this.roomName = "";
    },

    joinParty(party) {
      party.users++;
      alert(`You joined "${party.name}" 🎬`);
    }
  }
};
</script>