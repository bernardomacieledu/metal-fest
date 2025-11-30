<template>
  <div class="home">
    <div class="hero">
      <div class="hero-bg" :style="{ backgroundImage: `url(${bannerImg})` }"></div>

      <div class="hero-content">
        <h1 class="title">METAL FEST</h1>
        <h2 class="year">2026</h2>
        <p class="subtitle">Três dias de puro metal</p>
      </div>
    </div>

    <div class="cards-container">
      <div class="info-card">
        <div class="icon">📅</div>
        <h3>Data</h3>
        <p>18-20 de Julho, 2026</p>
      </div>

      <div class="info-card center-card">
        <div class="icon">📍</div>
        <h3>Local</h3>
        <p>Allianz Parque<br>São Paulo, SP</p>
      </div>

      <div class="info-card">
        <div class="icon">🎟️</div>
        <h3>Ingressos</h3>
        <p>R$ 399 - R$ 1.199<br>À venda agora</p>
      </div>
    </div>

    <div class="experience-section">
      <h2>A EXPERIÊNCIA DEFINITIVA DO METAL</h2>
      <p>
        Junte-se a milhares de metalheads por três dias inesquecíveis com os maiores nomes do rock e metal, encontros
        exclusivos com artistas, workshops com músicos lendários e muito mais.</p>
      <div class="btn-group">
        <RouterLink to="/programacao" class="btn-outline">Programação completa</RouterLink>
        <RouterLink to="/sobre" class="btn-outline">Saiba Mais</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
// Importe sua imagem aqui
import bannerImg from '@/assets/banner-home.jpg';
</script>

<style scoped>
/* --- MOBILE (BASE) --- */
.home {
  width: 100%;
  overflow-x: hidden;
}

.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center top;
  z-index: -2;
}

.hero-bg::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: -1;
}

.hero-bg::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent 50%, #050505 100%);
  z-index: -1;
}

.hero-content {
  z-index: 1;
  padding: 0 20px;
  margin-top: 0;
}

.title {
  font-family: 'Oswald', sans-serif;
  font-size: 3.5rem;
  color: var(--primary-red);
  margin: 0;
  line-height: 0.9;
  text-shadow: 0 5px 15px rgba(0, 0, 0, 0.8);
}

.year {
  font-family: 'Oswald', sans-serif;
  font-size: 2.5rem;
  color: white;
  margin: 0;
  font-weight: 300;
}

.subtitle {
  color: #ccc;
  letter-spacing: 3px;
  margin-top: 15px;
  text-transform: uppercase;
  font-size: 0.9rem;
}

/* CARDS */
.cards-container {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 0 20px;
  margin-top: -80px;
  position: relative;
  z-index: 10;
}

.info-card {
  background: #111;
  border-left: 4px solid var(--primary-red);
  padding: 20px;
  color: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.info-card h3 {
  font-family: 'Oswald', sans-serif;
  margin: 10px 0 5px;
  font-size: 1.3rem;
}

.info-card p {
  font-size: 0.9rem;
  color: #bbb;
  margin: 0;
}

.icon {
  font-size: 1.8rem;
  margin-bottom: 5px;
}

.experience-section {
  text-align: center;
  padding: 60px 20px;
}

.experience-section h2 {
  color: var(--primary-red);
  font-family: 'Oswald', sans-serif;
  font-size: 2rem;
  margin-bottom: 20px;
}

.btn-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: center;
}

.btn-outline {
  border: 1px solid var(--primary-red);
  color: white;
  padding: 12px 30px;
  display: inline-block;
  text-transform: uppercase;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-outline:hover {
  background: var(--primary-red);
  color: black;
}

/* --- DESKTOP (1024px+) --- */
@media (min-width: 1024px) {
  .hero {
    height: 100vh;
  }

  .hero-content {
    padding: 0;
  }

  .title {
    font-size: 8rem !important;
  }

  .year {
    font-size: 5rem !important;
  }

  .subtitle {
    font-size: 1.5rem !important;
    letter-spacing: 8px;
    margin-top: 25px;
  }

  .cards-container {
    flex-direction: row !important;
    justify-content: center;
    max-width: 1200px;
    margin: -120px auto 0 !important;
    gap: 30px;
    padding: 0 40px;
  }

  .info-card {
    flex: 1;
    padding: 40px 30px;
    text-align: center;
    transition: transform 0.3s ease;
  }

  .info-card:hover {
    transform: translateY(-10px);
  }

  .info-card h3 {
    font-size: 1.8rem;
  }

  .info-card p {
    font-size: 1.1rem;
  }

  .icon {
    font-size: 2.5rem;
  }

  .experience-section {
    max-width: 800px;
    margin: 100px auto;
    padding: 0 40px;
  }

  .experience-section h2 {
    font-size: 2.8rem;
  }

  .btn-group {
    flex-direction: row !important;
    justify-content: center;
    gap: 30px;
  }

  .btn-outline {
    padding: 15px 40px;
    font-size: 1.1rem;
    min-width: 200px;
  }
}

/* --- TABLET (768px - 1023px) --- */
@media (min-width: 768px) and (max-width: 1023px) {
  .title {
    font-size: 5rem;
  }

  .year {
    font-size: 3.5rem;
  }

  .subtitle {
    font-size: 1.1rem;
    letter-spacing: 5px;
  }

  .cards-container {
    flex-direction: row;
    flex-wrap: wrap;
    margin-top: -100px;
  }

  .info-card {
    flex: 1 1 calc(50% - 15px);
    min-width: 200px;
  }

  .btn-group {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>