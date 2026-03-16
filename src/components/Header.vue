<script setup>
import logo from '../images/image.png';
</script>

<template>
  <header>
    <div class="logo">
      <img :src="logo" alt="Logo" />
    </div>
    <nav>
      <ul>
        <li><RouterLink to="/">A propos</RouterLink></li>
        <li><RouterLink to="/skills">Competences</RouterLink></li>
        <li><RouterLink to="/projets">Projets</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  opacity: 0.90;
  color: white;
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  width: 100%;
  z-index: 100;
  border-bottom: 3px solid #8b5cf6;
  backdrop-filter: blur(5px);
}

.logo img {
  width: 50px;
  display: flex;
  align-items: center;
}

nav ul {
  list-style: none;
  display: flex;
}

nav a {
  color: white;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

nav a:hover {
  background-color:#8b5cf6;
}
</style>
