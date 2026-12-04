import { TestBed } from '@angular/core/testing';

import { BookingService } from './booking.service';
import { ConferenceService } from './conference.service';

describe('BookingService', () => {
  let bookingService: BookingService;
  let conferenceService: ConferenceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    bookingService = TestBed.inject(BookingService);
    conferenceService = TestBed.inject(ConferenceService);
  });

  it('should be created', () => {
    expect(bookingService).toBeTruthy();
  });

  it('book() should add one participant and count the booking', () => {
    const conf = conferenceService.getById(1)!;
    bookingService.book(conf);
    expect(bookingService.bookedCount()).toBe(1);
    expect(conferenceService.getById(1)!.nbParticipants).toBe(conf.nbParticipants + 1);
  });

  it('book() should do nothing when the conference is full', () => {
    const fullConf = conferenceService.getById(3)!; // Web Conference : 50 / 50
    bookingService.book(fullConf);
    expect(bookingService.bookedCount()).toBe(0);
  });
});
