import { TestBed } from '@angular/core/testing';

import { ConferenceService } from './conference.service';

describe('ConferenceService', () => {
  let service: ConferenceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConferenceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should only keep upcoming conferences', () => {
    const titles = service.upcomingConferences().map((conf) => conf.title);
    expect(titles).not.toContain('TypeScript Day');
    expect(titles.length).toBe(3);
  });

  it('should search by part of the title', () => {
    expect(service.searchByTitle('web').length).toBe(1);
  });
});
