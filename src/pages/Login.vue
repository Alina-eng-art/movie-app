<template>
  <div class="login-page">
    <div class="login-card">
      <h2>Sign in</h2>

      <div class="input-box">
        <input v-model="username" required autocomplete="off" />
        <label>Username</label>
      </div>

      <div class="input-box">
        <input v-model="email" required autocomplete="off" />
        <label>Email</label>
      </div>

      <div class="input-box">
        <input v-model="password" type="password" required />
        <label>Password</label>
      </div>

      <div class="remember">
        <input type="checkbox" v-model="remember" />
        <span>Remember me</span>
      </div>

      <p class="error" v-if="error">{{ error }}</p>

      <button class="login-btn" @click="login">
        Sign in
      </button>

      <button class="register-btn" @click="register">
        Sign up
      </button>
    </div>
  </div>
</template>

<script>
import { auth } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

export default {
  data() {
    return {
      username: "",
      email: "",
      password: "",
      remember: false,
      error: ""
    };
  },

  methods: {
    async login() {
      this.error = "";

      if (!this.email || !this.password) {
        this.error = "Введите email и пароль";
        return;
      }

      try {
        const res = await signInWithEmailAndPassword(
          auth,
          this.email,
          this.password
        );

        const user = {
          id: res.user.uid,
          email: res.user.email
        };

        // 🔥 ВСЕГДА сохраняем сюда
        localStorage.setItem("user", JSON.stringify(user));

        this.$router.push("/home");

      } catch (e) {
        this.error = e.code;
      }
    },

    async register() {
      this.error = "";

      if (!this.email || !this.password) {
        this.error = "Заполни поля";
        return;
      }

      if (this.password.length < 6) {
        this.error = "Пароль минимум 6 символов";
        return;
      }

      try {
        const res = await createUserWithEmailAndPassword(
          auth,
          this.email,
          this.password
        );

        const user = {
          id: res.user.uid,
          email: res.user.email
        };

        localStorage.setItem("user", JSON.stringify(user));

        this.$router.push("/home");

      } catch (e) {
        this.error = e.code;
      }
    }
  }
};
</script>
