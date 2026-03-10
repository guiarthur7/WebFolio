<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
</script>

<template>
    <Header />
    
    <main>
      <h1 class="titre">Contactez-moi</h1>
      <div class="contact-grid">
        <a href="mailto:arthurguillaume45@gmail.com" class="contact-card email">
          <div class="icon">✉️</div>
          <h3>Email</h3>
          <p>arthurguillaume45@gmail.com</p>
        </a>
        
        <a href="https://www.linkedin.com/in/arthur-guillaume-39b12633b/" target="_blank" class="contact-card linkedin">
          <div class="icon">💼</div>
          <h3>LinkedIn</h3>
          <p>Arthur Guillaume</p>
        </a>
        
        <a href="https://github.com/guiarthur7" target="_blank" class="contact-card github">
          <div class="icon">💻</div>
          <h3>GitHub</h3>
          <p>guiarthur7</p>
        </a>
      </div>
    </main>
    
    <Footer />
</template>

<style scoped>

.titre {
  font-size: 3rem;
  text-align: center;
  margin-bottom: 80px;
  margin-top: 190px;
  color: #8b5cf6;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.contact-card {
  background-color: #8b5cf6;
  padding: 40px 30px;
  border-radius: 20px;
  text-align: center;
  text-decoration: none;
  color: white;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.contact-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(139, 92, 246, 0.5);
}

.contact-card .icon {
  font-size: 3rem;
  margin-bottom: 10px;
}

.contact-card h3 {
  font-size: 1.5rem;
  margin: 0;
  font-weight: 600;
}

.contact-card p {
  font-size: 1rem;
  margin: 0;
  opacity: 0.9;
  word-break: break-word;
}
</style>
