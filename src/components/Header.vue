<template>
  <header class="header">
    <nav class="nav">
      <div class="logo">
        <router-link to="/">Metal Fest</router-link>
      </div>
      <ul class="nav-links">
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/programacao">Programação</router-link></li>
        <li><router-link to="/sobre">Sobre</router-link></li>
        <li><router-link to="/minha-agenda">Agenda</router-link></li>
      </ul>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Header'
}
</script>

<style scoped>
.header {
  background-color: #1a1a1a;
  border-bottom: 2px solid #ff0000;
  display: block;
  
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  max-width: 1200px; 
}

.logo a {
  color: #ff0000;
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
}

.nav-links {
  display: flex;
  list-style: none;
  white-space: nowrap;
  gap: 2rem;
}

a {
  white-space: nowrap;
  align-items: center;
  text-align: center;
}

.nav-links a {
  color: #ffffff;
  text-decoration: none;
  transition: color 0.3s;
  text-align: center;
  
}


.nav-links a:hover,
.nav-links a.router-link-active {
  color: #ff0000;
}
</style>