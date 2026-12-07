import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InscriptionConference } from './inscription-conference';

describe('InscriptionConference', () => {
  let component: InscriptionConference;
  let fixture: ComponentFixture<InscriptionConference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscriptionConference],
    }).compileComponents();

    fixture = TestBed.createComponent(InscriptionConference);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('form should be invalid when empty and valid with correct values', () => {
    expect(component.inscriptionForm.valid).toBe(false);
    expect(component.isValid()).toBe(false);

    component.inscriptionForm.setValue({
      name: 'Ala',
      email: 'ala.dhouib@esprit.tn',
      phone: '22123456',
      address: { street: 'Rue de la Liberté', city: 'Ariana' },
    });
    expect(component.inscriptionForm.valid).toBe(true);
    expect(component.isValid()).toBe(true);
  });

  it('should detect wrong values in every field', () => {
    component.inscriptionForm.setValue({
      name: 'Al',
      email: 'pas-un-email',
      phone: '12ab',
      address: { street: 'Rue', city: 'Une ville avec un nom beaucoup trop long' },
    });
    expect(component.name?.errors?.['minlength']).toBeTruthy();
    expect(component.email?.errors?.['email']).toBeTruthy();
    expect(component.phone?.errors?.['pattern']).toBeTruthy();
    expect(component.street?.errors?.['minlength']).toBeTruthy();
    expect(component.city?.errors?.['maxlength']).toBeTruthy();
    // Un FormGroup imbriqué invalide rend le formulaire entier invalide
    expect(component.inscriptionForm.get('address')?.invalid).toBe(true);
  });
});
