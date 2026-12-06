import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  // Même instance de BookingService que dans ConferenceList (providedIn: 'root')
  private readonly bookingService = inject(BookingService);

  // Signal partagé : la navbar se met à jour dès qu'une réservation est faite
  bookedCount = this.bookingService.bookedCount;
}
