import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useEventStore = defineStore('eventStore', () => {
  const events = ref([
    // --- SEXTA-FEIRA (Modern Metal / Metalcore) ---
    { id: 1, artist: 'Abertura dos Portões', time: '14:00', location: 'Entrada Principal', day: 'Sexta-feira', type: 'info' },
    { id: 2, artist: 'Spiritbox', time: '16:30', location: 'Palco Sunset', day: 'Sexta-feira', type: 'show' },
    { id: 3, artist: 'Sleep Token', time: '18:00', location: 'Palco Principal', day: 'Sexta-feira', type: 'show' },
    { id: 4, artist: 'Bring Me The Horizon', time: '20:00', location: 'Palco Principal', day: 'Sexta-feira', type: 'show' },
    { id: 5, artist: 'Slipknot', time: '22:30', location: 'Palco Principal', day: 'Sexta-feira', type: 'show' },

    // --- SÁBADO (Thrash / Heavy) ---
    { id: 6, artist: 'Abertura dos Portões', time: '14:00', location: 'Entrada Principal', day: 'Sábado', type: 'info' },
    { id: 7, artist: 'Sepultura', time: '16:00', location: 'Palco Sunset', day: 'Sábado', type: 'show' },
    { id: 8, artist: 'Pantera', time: '18:00', location: 'Palco Principal', day: 'Sábado', type: 'show' },
    { id: 9, artist: 'Megadeth', time: '20:00', location: 'Palco Principal', day: 'Sábado', type: 'show' },
    { id: 10, artist: 'Metallica', time: '22:30', location: 'Palco Principal', day: 'Sábado', type: 'show' },

    // --- DOMINGO (Legends / Prog) ---
    { id: 11, artist: 'Abertura dos Portões', time: '14:00', location: 'Entrada Principal', day: 'Domingo', type: 'info' },
    { id: 12, artist: 'Gojira', time: '16:30', location: 'Palco Sunset', day: 'Domingo', type: 'show' },
    { id: 13, artist: 'Ghost', time: '18:30', location: 'Palco Principal', day: 'Domingo', type: 'show' },
    { id: 14, artist: 'System Of A Down', time: '20:30', location: 'Palco Principal', day: 'Domingo', type: 'show' },
    { id: 15, artist: 'Iron Maiden', time: '23:00', location: 'Palco Principal', day: 'Domingo', type: 'show' }
  ]);

  const myAgendaIds = ref([]);

  // Retorna apenas os eventos que estão na lista de IDs salvos
  const myAgenda = computed(() => events.value.filter(e => myAgendaIds.value.includes(e.id)));

  function toggleAgenda(eventId) {
    if (myAgendaIds.value.includes(eventId)) {
      myAgendaIds.value = myAgendaIds.value.filter(id => id !== eventId);
    } else {
      myAgendaIds.value.push(eventId);
    }
  }

  function isInAgenda(eventId) {
    return myAgendaIds.value.includes(eventId);
  }

  return { events, myAgenda, toggleAgenda, isInAgenda };
});