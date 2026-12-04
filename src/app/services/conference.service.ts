import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../models/conference';

// providedIn: 'root' : une seule instance partagée par toute l'application
@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  // Catalogue : privé, seul le service peut le modifier
  private readonly conferencesList = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: "Les nouveautés d'Angular 21 : signals, zoneless et contrôle de flux natif.",
      date: new Date(2027, 10, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: "Atelier pratique sur la gestion d'état réactive avec les signals.",
      date: new Date(2027, 10, 30),
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Panorama des technologies web modernes.',
      date: new Date(2027, 10, 20),
      place: 'Sousse',
      maxParticipants: 50,
      nbParticipants: 50,
    },
    {
      // Conférence passée : elle ne doit PAS apparaître (filtre « à venir »)
      id: 4,
      title: 'TypeScript Day',
      description: 'Édition 2025, déjà terminée.',
      date: new Date(2025, 4, 10),
      place: 'Monastir',
      maxParticipants: 80,
      nbParticipants: 80,
    },
  ]);

  // Version en lecture seule pour les composants
  readonly conferences = this.conferencesList.asReadonly();

  // Signal calculé : recalculé automatiquement quand le catalogue change
  readonly upcomingConferences = computed(() =>
    this.conferencesList().filter((conf) => conf.date > new Date()),
  );

  // Conférences à venir dont le titre contient le texte recherché
  searchByTitle(term: string): Conference[] {
    const text = term.toLowerCase();
    return this.upcomingConferences().filter((conf) => conf.title.toLowerCase().includes(text));
  }

  getById(id: number | null): Conference | null {
    return this.conferencesList().find((conf) => conf.id === id) ?? null;
  }

  // Ajoute un participant (nouvelle liste => tous les écrans abonnés se mettent à jour)
  addParticipant(id: number): void {
    this.conferencesList.update((list) =>
      list.map((conf) =>
        conf.id === id ? { ...conf, nbParticipants: conf.nbParticipants + 1 } : conf,
      ),
    );
  }
}
