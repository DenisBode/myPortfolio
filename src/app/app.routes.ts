import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { Privacy } from './pages/privacy/privacy';

export const routes: Routes = [
  { path: '', component: Home, title: 'Denis Bode | Frontend Developer' },
  { path: 'impressum', component: LegalNotice, title: 'Impressum | Denis Bode' },
  { path: 'datenschutz', component: Privacy, title: 'Datenschutz | Denis Bode' },
  { path: '**', redirectTo: '' },
];
