<template>
  <div class="container">
    <h2>Register</h2>

    <form @submit.prevent="registerUser">
      <input v-model="form.name" placeholder="Name" required />
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Password" required />
      <input v-model="form.role"  placeholder="role" required />

      <button type="submit">Register</button>
    </form>

    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
import api from "../services/api";   // import service
export default {
  name: "Reg",

  data() {
    return {
      form: {
        name: "",
        email: "",
        password: "",
        role:""

      },
      message: ""
    };
  },

  methods: {
    registerUser() {
      api.post("/reg", this.form)
        .then((res) => {
          this.message = "Registration Successful ✅";
          console.log(res.data);
        })
        .catch((err) => {
          this.message = "Error occurred ❌";
          console.error(err);
        });
    }
  }
};
</script>

<style>
.container {
  max-width: 400px;
  margin: auto;
  padding: 20px;
}

input {
  display: block;
  width: 100%;
  margin: 10px 0;
  padding: 8px;
}

button {
  padding: 10px;
  width: 100%;
}
</style>
