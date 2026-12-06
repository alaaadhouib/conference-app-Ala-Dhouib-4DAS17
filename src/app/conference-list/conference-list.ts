import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Conference } from '../models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, ConferenceDetails, RouterOutlet],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  // inject() : Angular fournit les instances des services (pas de "new")
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  // État propre à l'affichage : texte de recherche et conférence cliquée
  searchTerm = signal('');
  selectedId = signal<number | null>(null);

  // Données lues depuis le service (le composant ne stocke plus le catalogue)
  conferences = this.conferenceService.conferences;

  filteredConferences = computed(() => this.conferenceService.searchByTitle(this.searchTerm()));

  // Envoyée au composant enfant ConferenceDetails (Prosit 2)
  selectedConference = computed(() => this.conferenceService.getById(this.selectedId()));

  remainingPlaces(conf: Conference): number {
    return conf.maxParticipants - conf.nbParticipants;
  }

  selectConference(conf: Conference): void {
    this.selectedId.set(conf.id);
  }

  // Appelée par le bouton de la carte ET par l'output (register) de l'enfant
  book(conf: Conference): void {
    this.bookingService.book(conf);
  }
}
