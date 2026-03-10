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
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  background-color: #8b5cf6;
  opacity: 0.9;
  color: white;
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  width: 100%;
  z-index: 100;
  border-bottom: 3px solid rgb(246, 240, 240);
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
  background-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}
</style>
