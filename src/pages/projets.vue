<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
</script>

<template>
  <Header />
  
  <main>
    <h1 class="titre">Mes <span class="projet">Projets</span></h1>
    <div class="projets-container">
      <a href="https://github.com/Lyon-Ynov-Campus/groupie-tracker-gp-armonik" target="_blank" class="projet-box armonik">
        <h2>ArmoniK</h2>
        <p>ArmoniK est une plateforme web interactive proposant des jeux musicaux multijoueurs. 
        Testez vos connaissances musicales à travers deux modes de jeu captivants : le Blind Test et le Petit Bac Musical.</p>
        <p class="competences">Compétences : WebSockets, SQLite, HTML/CSS, Golang, GIT</p>
      </a>
      <a href="https://github.com/guiarthur7/TERMINARPG" target="_blank" class="projet-box termina">
        <h2>Termina</h2>
        <p>Un RPG textuel en ligne de commande développé en Go, où vous incarnez un aventurier dans un monde fantasiste.</p>
        <p class="competences">Compétences : Golang, POO, Récursivité, HTML/CSS, GIT</p>
      </a>
      <a href="https://github.com/guiarthur7/Power4-ArthurGUILLAUME" target="_blank" class="projet-box puissance4">
        <h2>Power4</h2>
        <p>Power 4 Web est un jeu de Puissance 4 multijoueur local. Deux joueurs peuvent s'affronter sur le même ordinateur à travers une interface graphique élégante.</p>
        <p class="competences">Compétences : Golang, HTML/CSS, POO, GIT</p>
      </a>
    </div>
  </main>
  
  <Footer />
</template>

<style scoped>

.titre {
  text-align: center;
  margin-bottom: 100px;
  margin-top: 190px;
  font-size: 3rem;
  color: #ffffff;
}

.projets-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
}

.projet {
  color:#8b5cf6;
}

.projet-box {
  display: block;
  padding: 30px 40px;
  border-radius: 20px;
  color: white;
  transition: 0.3s;
  text-decoration: none;
  cursor: pointer;
  border: 2px solid #8b5cf6;
  background: transparent; 
}

.projet-box:hover {
  transform: scale(1.02);
}

.projet-box h2 {
  color: white;
  font-size: 2rem;
  margin-bottom: 15px;
}

.projet-box p {
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 10px;
}

.competences {
  font-style: italic;
  opacity: 0.9;
  margin-top: 15px;
}

.puissance4 {
    margin-bottom: 100px;
}

</style>

main {
  background-color: #1d1e23;
}
