import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Profil } from './profil/profil';
import { ConferenceList } from './conference-list/conference-list';
import { Friends } from './friends/friends';
import { Notifications } from './notifications/notifications';
import { InscriptionConference } from './inscription-conference/inscription-conference';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  // Page par défaut : URL vide -> redirection automatique vers /accueil
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },

  // Routes statiques : un path = un composant
  { path: 'accueil', component: Home },
  { path: 'profil', component: Profil },
  { path: 'amis', component: Friends },
  { path: 'notifications', component: Notifications },

  // Route avec route enfant (Figure 3) : l'enfant s'affiche DANS ConferenceList
  {
    path: 'conferences',
    component: ConferenceList,
    children: [{ path: 'inscription/:id/:title', component: InscriptionConference }],
  },

  // Route paramétrée (Figure 2) : :id et :title sont lus depuis l'URL
  { path: 'inscription/:id/:title', component: InscriptionConference },

  // Faux path : toute URL inconnue -> page 404 (toujours en dernier)
  { path: '**', component: NotFound },
];
