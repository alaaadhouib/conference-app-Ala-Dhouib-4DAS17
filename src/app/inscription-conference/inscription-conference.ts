import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-inscription-conference',
  imports: [ReactiveFormsModule],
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

  // Formulaire réactif : créé dans la classe, lié au template avec [formGroup]
  inscriptionForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    // Téléphone : obligatoire, exactement 8 chiffres (pattern = expression régulière)
    phone: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{8}$')]),
    // FormGroup imbriqué : l'adresse regroupe deux FormControl
    address: new FormGroup({
      street: new FormControl('', [Validators.required, Validators.minLength(5)]),
      city: new FormControl('', [Validators.required, Validators.maxLength(20)]),
    }),
  });

  // Signals + Reactive Forms : statut du formulaire (VALID / INVALID) converti en signal
  private readonly formStatus = toSignal(this.inscriptionForm.statusChanges, {
    initialValue: this.inscriptionForm.status,
  });
  readonly isValid = computed(() => this.formStatus() === 'VALID');

  // Accès aux FormControl depuis le FormGroup parent (pour afficher les erreurs)
  get name() {
    return this.inscriptionForm.get('name');
  }

  get email() {
    return this.inscriptionForm.get('email');
  }

  get phone() {
    return this.inscriptionForm.get('phone');
  }

  // Contrôles du FormGroup imbriqué : chemin 'address.street' / 'address.city'
  get street() {
    return this.inscriptionForm.get('address.street');
  }

  get city() {
    return this.inscriptionForm.get('address.city');
  }

  // Appelée à la soumission du formulaire (ngSubmit)
  showForm(): void {
    if (this.inscriptionForm.invalid) {
      return;
    }
    console.log(this.inscriptionForm.value);

    // Les paramètres d'URL sont des textes : Number() convertit l'id en nombre
    const conf = this.conferenceService.getById(Number(this.id()));
    if (conf) {
      this.bookingService.book(conf);
    }
    // Navigation programmée : redirection automatique après l'inscription
    this.router.navigate(['/conferences']);
  }
}
