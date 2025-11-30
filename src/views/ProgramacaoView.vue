<template>
  <div class="schedule-page">
    <div class="header-schedule">
      <h2>PROGRAMAÇÃO DO EVENTO</h2>
      <p>Clique em "Quero Ir" para adicionar à sua agenda</p>
    </div>

    <div v-for="(events, dayName) in groupedEvents" :key="dayName" class="day-section">
      
      <div class="day-title">
        <h3>{{ dayName }}</h3>
        <div class="line"></div>
      </div>

      <div class="bands-list">
        <div v-for="event in events" :key="event.id" class="band-item">
          <div class="band-info">
            <span class="type-label" :class="{ 'info-type': event.type === 'info' }">
              {{ event.type === 'show' ? '🎸 Show' : 'ℹ️ Info' }}
            </span>
            <h3>{{ event.artist }}</h3>
            <span class="time-loc">{{ event.time }} • {{ event.location }}</span>
          </div>
          
          <button 
            v-if="event.type === 'show'"
            @click="store.toggleAgenda(event.id)"
            :class="['btn-wish', { 'added': store.isInAgenda(event.id) }]">
            {{ store.isInAgenda(event.id) ? 'REMOVER' : 'QUERO IR' }}
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useEventStore } from '../stores/eventStore';

const store = useEventStore();

// Agrupa os eventos por dia automaticamente
const groupedEvents = computed(() => {
  const groups = {};
  store.events.forEach(event => {
    if (!groups[event.day]) {
      groups[event.day] = [];
    }
    groups[event.day].push(event);
  });
  return groups;
});
</script>

<style scoped>
.schedule-page { 
  padding: 120px 20px 50px; /* Padding top alto por causa do header fixo */
  max-width: 900px; 
  margin: 0 auto; 
}

.header-schedule { text-align: center; margin-bottom: 50px; }
.header-schedule h2 { color: var(--primary-red); font-size: 2.5rem; margin-bottom: 5px; font-family: 'Oswald', sans-serif; }
.header-schedule p { color: #888; font-family: sans-serif; font-size: 1rem; }

/* SEÇÃO DO DIA */
.day-section { margin-bottom: 60px; }

.day-title { margin-bottom: 25px; display: flex; align-items: center; gap: 20px; }
.day-title h3 { 
  font-size: 2.5rem; 
  color: #fff; 
  margin: 0; 
  text-transform: uppercase; 
  font-family: 'Oswald', sans-serif;
  white-space: nowrap;
}
.line { width: 100%; height: 2px; background: var(--primary-red); opacity: 0.5; }

/* CARD DA BANDA */
.band-item {
  background: #111;
  border: 1px solid #222;
  border-left: 3px solid #333; /* Borda lateral cinza padrão */
  padding: 20px;
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  transition: transform 0.2s;
}

.band-item:hover { transform: translateX(5px); border-left-color: var(--primary-red); }

/* Conteúdo do Card */
.band-info h3 { margin: 5px 0; font-size: 1.6rem; color: white; letter-spacing: 1px; font-family: 'Oswald', sans-serif; }
.type-label { color: var(--primary-red); font-size: 0.8rem; font-weight: bold; text-transform: uppercase; display: block; margin-bottom: 5px; }
.type-label.info-type { color: #888; } /* Cor diferente para infos */
.time-loc { color: #777; font-family: sans-serif; font-size: 0.95rem; display: block; }

/* Botão */
.btn-wish {
  background: transparent;
  border: 1px solid #444;
  color: #fff;
  padding: 12px;
  text-transform: uppercase;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  transition: 0.2s;
  font-family: 'Oswald', sans-serif;
}

.btn-wish:hover { border-color: white; }

.btn-wish.added {
  background: var(--primary-red);
  border-color: var(--primary-red);
  color: white;
}

/* DESKTOP */
@media (min-width: 768px) {
  .band-item {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 25px;
  }
  .btn-wish {
    width: auto;
    min-width: 140px;
    padding: 10px 30px;
  }
}
</style>