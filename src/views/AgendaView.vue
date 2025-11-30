<template>
  <div class="page-container">
    <div class="agenda-header">
      <h2>Minha Agenda</h2>
      <p v-if="store.myAgenda.length === 0">Sua agenda pessoal está vazia</p>
    </div>

    <div v-if="store.myAgenda.length === 0" class="empty-state">
      <h3>Nenhuma Atividade Selecionada</h3>
      <p>Navegue pela programação e adicione atividades para criar sua experiência perfeita no Metal Fest!</p>
      <div class="icon-placeholder">📒</div> 
      </div>

    <div v-else class="event-list">
      <div v-for="event in store.myAgenda" :key="event.id" class="event-card">
        <div class="card-content">
          <h3>{{ event.artist }}</h3>
          <div class="card-meta">
            <span>{{ event.time }} - {{ event.location }}</span>
          </div>
        </div>
        <button @click="store.toggleAgenda(event.id)" class="btn-remove">X</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useEventStore } from '../stores/eventStore';
const store = useEventStore();
</script>

<style scoped>
.page-container { padding: 100px 20px 40px; text-align: center; min-height: 60vh; display: flex; flex-direction: column; }
.agenda-header h2 { color: var(--primary-red); font-size: 2.5rem; margin-bottom: 10px; }
.empty-state { margin-top: 50px; color: #666; }
.empty-state h3 { color: #444; font-size: 1.5rem; }
.icon-placeholder { font-size: 8rem; margin-top: 30px; opacity: 0.3; }

.event-card {
  background: var(--card-bg);
  border-left: 4px solid var(--primary-red);
  padding: 20px;
  margin-bottom: 15px;
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.btn-remove { background: none; border: none; color: #666; font-size: 1.2rem; cursor: pointer; }

/* DESKTOP */
@media (min-width: 1024px) {
  .page-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 150px 40px 80px;
  }
  
  .agenda-header h2 {
    font-size: 3rem;
  }
  
  .event-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 20px;
    max-width: 1000px;
    margin: 0 auto;
  }
  
  .event-card {
    margin-bottom: 0;
    padding: 25px;
  }
  
  .empty-state {
    max-width: 600px;
    margin: 80px auto;
  }
  
  .empty-state h3 {
    font-size: 2rem;
  }
  
  .empty-state p {
    font-size: 1.1rem;
  }
}
</style>