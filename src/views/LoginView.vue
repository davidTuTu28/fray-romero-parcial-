
<template>
  <div class="login-page">
    <video autoplay muted loop class="background-video">
      <source src="" type="video/mp4" />
    </video>
    <div class="login-card">
      <h2>Ingresa las credenciales</h2>
      <input v-model="cedula" placeholder="Cédula" />
      <input v-model="password" type="password" placeholder="Contraseña" />
      <button @click="login">Iniciar Sesión</button>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      cedula: '',
      password: ''
    }
  },
  methods: {
    async login() {
      try {
        const url = `https://192.168.0.101/APIV2/model/parcial.php?dato=getviajero&cedula=${this.cedula}`;
        const response = await axios.get(url);

        if (response.data && this.password === '123456') {
          this.$router.push({ name: 'MillasView', params: { id: this.cedula } });
        } else {
          alert("Usuario o contraseña incorrectos");
        }
      } catch (error) {
        alert("Usuario o contraseña incorrectos");
      }
    }
  }
}
</script>


<style scoped>
.login-page {
 min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
.background-video {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  object-fit: cover;
}
.login-card {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(255, 255, 255, 0.95);
  padding: 10rem;
  border-radius: 10px;
  text-align: center;
    background: rgb(255, 255, 255);
  border-radius: 30px;
  padding: 50px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 500px;

}
</style>
