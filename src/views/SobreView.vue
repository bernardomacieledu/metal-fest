<template>
  <div class="sobre-page">
    <div class="banner-sobre" :style="{ backgroundImage: `url(${aboutImg})` }"></div>

    <div class="content-sobre">
      <h2>Sobre o Metal Fest</h2>

      <div class="text-block">
        <h3>Nossa História</h3>
        <p>Desde 2010, o Metal Fest tem sido o destino principal para fãs de heavy metal e rock em todo o mundo. O que
          começou como um evento de um dia com bandas locais cresceu e se tornou uma celebração de três dias de tudo que
          é metal, apresentando headliners lendários, artistas emergentes e uma experiência de festival incomparável.
        </p>
        <p>Todos os anos, reunimos a comunidade global do metal para um fim de semana inesquecível de música,
          camaradagem e intensidade sônica pura. Do thrash ao progressivo, doom ao power metal, o Metal Fest celebra
          todos os subgêneros e honra a diversidade que torna a cultura do heavy metal tão vibrante.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// IMPORTANDO A IMAGEM
import aboutImg from '@/assets/about.jpg';
</script>

<style scoped>
.banner-sobre {
  margin-top: 15vh;
  margin-bottom: 15vh;
  height: 50vh;
  position: relative;
  background-size: cover;
  background-position: center top;
}

/* Gradiente na imagem de sobre também */
.banner-sobre::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent 0%, #000000 100%);
}

.content-sobre {
  padding: 20px;
  position: relative;
  z-index: 2;
  margin-top: -60px;
  /* Puxa o texto para cima do gradiente */
}

.content-sobre h2 {
  color: #ff0000;
  font-size: 2rem;
  text-align: center;
  margin-bottom: 30px;
  text-transform: uppercase;
}

.text-block {
  color: #ccc;
  line-height: 1.5;
  font-size: 0.95rem;
}

.text-block h3 {
  color: white;
  margin-top: 20px;
}

/* DESKTOP */
@media (min-width: 1024px) {
  .sobre-page {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .banner-sobre {
    height: 60vh;
  }
  
  .content-sobre {
    max-width: 800px;
    margin: -100px auto 0;
    padding: 0 40px 80px;
  }
  
  .content-sobre h2 {
    font-size: 3rem;
    margin-bottom: 50px;
  }
  
  .text-block {
    font-size: 1.1rem;
    line-height: 1.7;
  }
  
  .text-block h3 {
    font-size: 1.5rem;
  }
}
</style>