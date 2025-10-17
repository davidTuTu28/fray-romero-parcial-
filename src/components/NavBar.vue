
<template>
  <div class="navbar">
    <ul>
      <li><router-link to="/">Inicio</router-link></li>
      <li><router-link :to="{ name: 'MillasView', params: { id: userId } }">Mis Millas</router-link></li>
    </ul>
  </div>
</template>

<script>
export default {
  computed: {
    userId() {
      return this.$route.params.id;
    }
  }
}
</script>

<style scoped>
.navbar {
  height: 100%;
  background-color: #007bff;
  padding: 1rem;
  
}
.navbar ul {
  list-style: none;
  padding: 0;
}
.navbar li {
  margin-bottom: 1rem;
}
.navbar a {
  color: white;
  text-decoration: none;
}
</style>
