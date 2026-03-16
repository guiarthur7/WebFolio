<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import Divider from '../components/Divider.vue';
</script>

<template>
    <Header />
    
    <main>
      <h1 class="titre">Mes <span class="skills">Compétences</span></h1>
      <div class="container">
        <div class ="langages">
          <h2>Langages</h2><br>
          <div class="langageslist">
            <p><i class="devicon-html5-plain colored"></i> HTML/CSS</p>
            <p><i class="devicon-go-original-wordmark colored"></i> Golang</p>
            <p><i class="devicon-python-plain colored"></i> Python</p>
            <p><i class="devicon-javascript-plain colored"></i> JavaScript</p>
          </div>
        </div>

        <div class="reseau">
          <h2>Réseau</h2><br>
          <div class="reseaulist">
            <p><i class="devicon-linux-plain"></i> Linux</p>
            <p><i class="devicon-apache-plain colored"></i> Apache</p>
            <p>Cisco</p>
            <p><i class="devicon-virtualbox-plain colored"></i> VirtualBox</p>
          </div>
        </div>

        <div class="bdd">
          <h2>BDD</h2><br>
          <div class="bddlist">
            <p>StarUML</p>
            <p><i class="devicon-sqlite-plain colored"></i> SQLite</p>
            <p><i class="devicon-mysql-plain colored"></i> MySQL</p>
            <p><i class="devicon-postgresql-plain colored"></i> PostgreSQL</p>
          </div>
        </div>
      </div>

      <Divider />
      <h1 class="titre2">En cours <span class="acq">d'acquisition</span></h1>
      <div class="container">
        <div class ="langages">
          <h2>Frameworks</h2><br>
          <div class="langageslist">
            <p><i class="devicon-vuejs-plain colored"></i> Vue.JS</p>
            <p><i class="devicon-nodejs-plain colored"></i> Node.JS</p>
            <p><i class="devicon-react-original colored"></i> React.JS</p>
            <p><i class="devicon-express-original"></i> Express.JS</p>
          </div>
        </div>
      </div>
    </main>
    
    <Footer />
</template>

<style scoped>

.titre {
  font-size: 3rem;
  text-align: center;
  margin-bottom: 100px;
  margin-top: 190px;
  color: #ffffff;
}

.titre2 {
  font-size: 3rem;
  text-align: center;
  margin-bottom: 100px;
  color: #ffffff;
}

.skills {
  color:#8b5cf6
}

.container {
  display: flex;
  gap: 50px;
  justify-content: center;
  margin-bottom: 100px;
}

.langages, .reseau, .bdd {
  max-width: 300px;
  /* background-color: #8b5cf6; */ /* Supprimé le fond violet */
  background: transparent;         /* Fond transparent */
  border: 2px solid #8b5cf6;      /* Ajouté une bordure violette */
  border-radius: 20px;
  padding: 50px;
  font-size: 20px;
  text-align: left;
  transition: 0.3s;
}

.acq {
  color: #8b5cf6;
}

.langages:hover, .reseau:hover, .bdd:hover {
  transform: scale(1.1);
}

.langageslist p,
.reseaulist p,
.bddlist p {
  display: flex;
  align-items: center;
  gap: 10px;
}

.langageslist i,
.reseaulist i,
.bddlist i {
  font-size: 24px;
}

</style>