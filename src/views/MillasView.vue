
<template>
  <div class="p-grid">
    <div class="p-col-fixed" style="width: 200px;">
      <NavBar />
    </div>
    <div class="p-col">
      <h2>Mis Millas</h2>
      <div v-for="milla in millas" :key="milla.id" class="milla-card" :class="{ vencida: isVencida(milla.fechaVencimiento) }">
        <p><strong>Ruta:</strong> {{ milla.concepto }}</p>
        <p><strong>Millas:</strong> {{ milla.millas }}</p>
        <p><strong>Acumuladas:</strong> {{ milla.fechaAcumulacion }}</p>
        <p><strong>Vencen:</strong> {{ milla.fechaVencimiento }}</p>
        <p v-if="isVencida(milla.fechaVencimiento)" style="color: red;">Millas vencidas</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
import NavBar from '../components/NavBar.vue'

export default {
  components: {
    NavBar
  },
  data() {
    return {
      millas: []
    }
  },
  mounted() {
    const cedula = this.$route.params.id;
    const url = `https://192.168.0.101/APIV2/model/parcial.php?dato=getmillasxcedula&cedula=${cedula}`;

    axios.get(url)
      .then(response => {
        this.millas = Array.isArray(response.data) ? response.data : [response.data];
      })
      .catch(error => {
        console.error("Error al obtener las millas:", error);
      });
  },
  methods: {
    isVencida(fecha) {
      return new Date(fecha) < new Date();
    }
  }
}
</script>


<style scoped>
.milla-card {
  padding: 1rem;
  margin: 1rem 0;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.vencida {
  border-color: red;
  background-color: #ffe5e5;
}
</style>
