import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-inscription-conference',
  imports: [],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css',
})
export class InscriptionConference {
  // Paramètres de l'URL /inscription/:id/:title reçus grâce à withComponentInputBinding()
  // (le nom de l'input = le nom du paramètre dans la route)
  readonly id = input<string>();
  readonly title = input<string>();

  private readonly router = inject(Router);
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  confirm(): void {
    // Les paramètres d'URL sont des textes : Number() convertit l'id en nombre
    const conf = this.conferenceService.getById(Number(this.id()));
    if (conf) {
      this.bookingService.book(conf);
    }
    // Navigation programmée : redirection automatique après l'inscription
    this.router.navigate(['/conferences']);
  }
}
