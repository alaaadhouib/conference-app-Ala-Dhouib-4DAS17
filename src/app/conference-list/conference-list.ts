import { Component, signal } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  // Texte tapé dans la recherche (lié à l'input avec [(ngModel)])
  searchTerm = signal('');

  // Conférence cliquée : elle est envoyée au composant enfant ConferenceDetails
  selectedConference = signal<Conference | null>(null);

  conferences: Conference[] = [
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
  ];

  // Conférences à venir dont le titre contient le texte recherché
  filteredConferences(): Conference[] {
    const today = new Date();
    const term = this.searchTerm().toLowerCase();
    return this.conferences.filter(
      (conf) => conf.date > today && conf.title.toLowerCase().includes(term),
    );
  }

  remainingPlaces(conf: Conference): number {
    return conf.maxParticipants - conf.nbParticipants;
  }

  selectConference(conf: Conference): void {
    this.selectedConference.set(conf);
  }

  // Appelée par le bouton de la carte ET par l'output (register) de l'enfant
  addParticipant(conf: Conference): void {
    if (this.remainingPlaces(conf) > 0) {
      conf.nbParticipants++;
    }
  }
}
