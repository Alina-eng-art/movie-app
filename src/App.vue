<template>
  <div class="app-layout">

    <!-- SIDEBAR -->
    <div class="sidebar-box" v-if="!isLoginPage">

      <h2 class="sidebar-logo">Netflix<span>.</span></h2>

      <!-- MENU -->
      <div class="sidebar-menu">
        <p :class="{ active: isActive('/') }" @click="go('/')">
          <svg viewBox="0 0 24 24">
            <path d="M3 10L12 3L21 10V21H14V14H10V21H3V10Z"/>
          </svg>
          Browse
        </p>

        <p :class="{ active: isActive('/watchlist') }" @click="go('/watchlist')">
          <svg viewBox="0 0 24 24">
            <path d="M20.8 5.6C19.7 4.5 18.2 4 16.6 4C15 4 13.6 4.7 12.6 5.8L12 6.5L11.4 5.8C10.4 4.7 9 4 7.4 4C5.8 4 4.3 4.5 3.2 5.6C1 7.8 1 11.3 3.2 13.5L12 22L20.8 13.5C23 11.3 23 7.8 20.8 5.6Z"/>
          </svg>
          Watchlist
        </p>

        <p :class="{ active: isActive('/coming') }" @click="go('/coming')">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7V12L15 14"/>
          </svg>
          Coming soon
        </p>
      </div>

      <!-- SOCIAL -->
      <div class="sidebar-menu">
        <h4>Social</h4>

        <p :class="{ active: isActive('/friends') }" @click="go('/friends')">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20C4 16 8 14 12 14C16 14 20 16 20 20"/>
          </svg>
          Friends
        </p>

        <p :class="{ active: isActive('/parties') }" @click="go('/parties')">
          <svg viewBox="0 0 24 24">
            <path d="M3 21L21 3"/>
            <path d="M15 3L21 9L9 21H3V15L15 3Z"/>
          </svg>
          Parties
        </p>
      </div>

      <!-- GENERAL -->
      <div class="sidebar-menu">
        <h4>General</h4>

        <p :class="{ active: isActive('/settings') }" @click="go('/settings')">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19 12A7 7 0 1 1 12 5"/>
          </svg>
          Settings
        </p>

        <p class="sidebar-logout" @click="logout">
          <svg viewBox="0 0 24 24">
            <path d="M9 21H5V3H9"/>
            <path d="M16 17L21 12L16 7"/>
            <path d="M21 12H9"/>
          </svg>
          Log out
        </p>
      </div>

      <!-- PROFILE -->
      <div class="sidebar-profile">
        <p>Popcorn Addict</p>
        <span>4 hrs viewing time</span>
        <button>View challenges</button>
      </div>

    </div>

    <!-- MAIN -->
    <div class="app-main">
      <router-view />
    </div>

  </div>
</template>

<script>
export default {
  computed: {
    isLoginPage() {
      return this.$route.path === "/login";
    }
  },
  methods: {
    go(path) {
      this.$router.push(path);
    },
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
    isActive(path) {
      return this.$route.path === path;
    }
  }
};
</script>
