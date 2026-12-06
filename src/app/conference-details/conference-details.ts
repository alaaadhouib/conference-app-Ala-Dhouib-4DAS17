import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // Input : reçoit la conférence sélectionnée depuis le parent (ConferenceList)
  readonly conference = input<Conference | null>(null);

  // Output : prévient le parent qu'on a cliqué sur "S'inscrire"
  readonly register = output<Conference>();

  onRegister(conf: Conference): void {
    this.register.emit(conf);
  }
}
