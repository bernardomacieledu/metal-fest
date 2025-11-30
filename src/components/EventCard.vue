<template>
  <div class="event-card">
    <div class="event-type">{{ event.type }}</div>
    <h3 class="event-title">{{ event.title }}</h3>
    <p class="event-description">{{ event.description }}</p>
    <div class="event-details">
      <span class="event-day">{{ event.day }}</span>
      <span class="event-time">{{ event.time }}</span>
      <span class="event-location">↑ {{ event.location }}</span>
    </div>
    <button 
      @click="toggleAgenda"
      :class="['agenda-btn', { 'in-agenda': isEventInAgenda }]"
    >
      {{ isEventInAgenda ? 'Remover' : 'Quero Ir' }}
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'EventCard',
  props: {
    event: {
      type: Object,
      required: true
    }
  },
  computed: {
    ...mapGetters(['isInAgenda']),
    isEventInAgenda() {
      return this.isInAgenda(this.event.id)
    }
  },
  methods: {
    ...mapActions(['addToAgenda', 'removeFromAgenda']),
    toggleAgenda() {
      if (this.isEventInAgenda) {
        this.removeFromAgenda(this.event.id)
      } else {
        this.addToAgenda(this.event)
      }
    }
  }
}
</script>

<style scoped>
.event-card {
  background: #2a2a2a;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  position: relative;
}

.event-type {
  background: #ff0000;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  display: inline-block;
  margin-bottom: 1rem;
}

.event-title {
  color: #ffffff;
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

.event-description {
  color: #cccccc;
  margin-bottom: 1rem;
}

.event-details {
  display: flex;
  gap: 1rem;
  color: #ff0000;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.agenda-btn {
  background: #ff0000;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.agenda-btn:hover {
  background: #cc0000;
}

.agenda-btn.in-agenda {
  background: #666;
}

.agenda-btn.in-agenda:hover {
  background: #555;
}
</style>