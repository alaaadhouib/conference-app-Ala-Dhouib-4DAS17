import { Injectable, computed, inject, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { ConferenceService } from './conference.service';

// providedIn: 'root' : la navbar et la liste reçoivent LA MÊME instance
@Injectable({
  providedIn: 'root',
})
export class BookingService {
  // Un service peut lui aussi injecter un autre service
  private readonly conferenceService = inject(ConferenceService);

  // Ids des conférences réservées par l'utilisateur
  private readonly bookedIds = signal<number[]>([]);

  // Nombre de conférences réservées (affiché dans la navbar)
  readonly bookedCount = computed(() => this.bookedIds().length);

  isBooked(id: number): boolean {
    return this.bookedIds().includes(id);
  }

  // Réserver une place : +1 participant et la conférence est ajoutée aux réservations
  book(conf: Conference): void {
    if (conf.nbParticipants >= conf.maxParticipants) {
      return; // conférence complète
    }
    this.conferenceService.addParticipant(conf.id);
    if (!this.isBooked(conf.id)) {
      this.bookedIds.update((ids) => [...ids, conf.id]);
    }
  }
}
