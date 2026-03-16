<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import Divider from '../components/Divider.vue';
import { Icon } from '@iconify/vue';

</script>

<template>
    <Header />
  
  <main>
    <div class="nom">
      <h1>Arthur<br><div class="nomf"><h1>Guillaume.</h1></div>
      </h1>
      <a href="https://github.com/guiarthur7"><Icon icon="mdi:github" class="icon-col" /></a>
      <a href="https://www.linkedin.com/in/arthur-guillaume-39b12633b/"><Icon icon="mdi:linkedin" class="icon-col" /></a>
      <a href="https://www.instagram.com/arthur_gj/"><Icon icon="mdi:instagram" class="icon-col" /></a>
    </div>

    <Divider />

    <div class="apropos" id="apropos">
        <h1>About <span class="me">me</span></h1>
        <h2>Étudiant passionné en <span class="bachelor">B1 Informatique à Ynov Lyon</span>, je me spécialise dans le développement web et la programmation. J'aime créer des solutions élégantes à des problèmes complexes et découvrir de nouvelles technologies chaque jour.</h2>
        <h1>Chiffres <span class= "key">clés</span> :</h1>
        <div class="projectexp">
          <h2><span class="ten">+10</span> <span class="projets">Projets</span></h2>
          <h2><span class="ten">+5</span> <span class="projets">Technologies</span></h2>
        </div>
      </div>

    <Divider />

    <div class="parcours">
      <div class="parcours-content">
        <h2>Mon <span class="par">Parcours</span></h2>
        <div class="timeline">
          <div class="timeline-item">
            <div class="timeline-year">2024</div>
            <div class="timeline-content">
              <h3>Premiers pas en programmation</h3>
              <p>Découverte de la programmation grâce à la spécialité NSI.</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-content">
              <h3>Baccalauréat</h3>
              <p>Obtention du baccalauréat avec mention très bien (spécialité mathématiques et NSI)</p>
            </div>
            <div class="timeline-year">2025</div> 
          </div>
          <div class="timeline-item">
            <div class="timeline-year">2026</div>
            <div class="timeline-content">
              <h3>B1 Informatique</h3>
              <p>Ynov Lyon - Formation en développement web, programmation et systèmes informatiques</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
  
  <Footer />
</template>

<style scoped>

.nom {
  margin-bottom: 210px;
  margin-top: 325px;
  margin-left: 200px;
  text-align: left;
  letter-spacing: 10px;
  font-size: 7rem ;
}

.nomf:hover {
  transform: translateX(100px);
  color:#ffffff;
}

.nomf {
  color: #8b5cf6;
  transition: 0.3s;
  display: inline-block;
  font-size: 7rem;
  margin-left: -14px;
}

.apropos h2 {
  max-width: 38.5%;
  text-align: justify;
  margin: 0 auto;
  margin-bottom: 80px;
  line-height: 1.8;
  font-size: 1.2rem;
  font-weight: normal;
}

.apropos h1 {
  margin-bottom: 80px;
  margin-top: 100px;
  text-align: center;
  font-size: 60px;
}

.ten {
  font-size: 50px;
  color: #8b5cf6;
}

.me, .bachelor {
  color: #8b5cf6;
}

.projets {
  font-size: 25px;
}

.projectexp h2 {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 20px;
}

.projectexp {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 50px;
}

.key {
  color: #8b5cf6;
}

.parcours {
  margin: 100px 0;
  padding: 20px;
}

.parcours-content {
  border: 2px solid #8b5cf6;
  max-width: 900px;
  margin: 0 auto;
  padding: 50px 60px;
  border-radius: 20px;
}

.parcours-content h2 {
  color: white;
  font-size: 3rem;
  margin: 0 0 50px 0;
  text-align: center;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.timeline-item {
  display: flex;
  gap: 30px;
  align-items: center;
}

.timeline-year {
  font-size: 2rem;
  font-weight: bold;
  color: white;
  min-width: 100px;
}

.timeline-content {
  padding: 25px;
  border-radius: 10px;
  flex: 1;
  background: rgba(255,255,255,0.10);
}

.timeline-content h3 {
  color: #8b5cf6;
  font-size: 1.5rem;
  margin: 0 0 10px 0;
}

.timeline-content p {
  font-size: 1rem;
  margin: 0;
}

.par {
  color: #8b5cf6;
}

.icons-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-left: 18px;
}

.icon-col {
  width: 2.5rem;
  height: 2.5rem;
  color: #8b5cf6;
  transition: color 0.2s, transform 0.2s;
  cursor: pointer;
}

.icon-col:hover {
  color: #fafafa;
  transform: scale(1.15);
  transform: translateY(-10px);
}

</style>
