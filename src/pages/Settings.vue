<template>
  <div class="settings-page">

    <h1>Settings</h1>

    <div class="settings-container">

      <!-- Профиль -->
      <div class="settings-card">
        <h2>Profile</h2>

        <div class="settings-row">
          <label>Name</label>
          <input type="text" v-model="user.name" />
        </div>

        <div class="settings-row">
          <label>Email</label>
          <input type="email" v-model="user.email" />
        </div>

        <button class="btn-save" @click="saveUser">
          Save changes
        </button>
      </div>

      <!-- Preferences -->
      <div class="settings-card">
        <h2>Preferences</h2>

        <div class="settings-row">
          <label>Dark mode</label>
          <input type="checkbox" v-model="dark" />
        </div>

        <div class="settings-row">
          <label>Notifications</label>
          <input type="checkbox" v-model="notifications" />
        </div>
      </div>

      <!-- Danger zone -->
      <div class="settings-card danger">
        <h2>Danger zone</h2>

        <button class="btn-logout" @click="logout">
          Log out
        </button>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const user = ref({
  name: "",
  email: ""
});

const dark = ref(true);
const notifications = ref(true);

onMounted(() => {
  const saved = JSON.parse(localStorage.getItem("user"));
  if (saved) {
    user.value = saved;
  }
});

const saveUser = () => {
  localStorage.setItem("user", JSON.stringify(user.value));
  alert("Saved!");
};

const logout = () => {
  localStorage.removeItem("user");
  router.push("/login");
};
</script>