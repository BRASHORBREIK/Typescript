import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Home } from './components/home/home';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { SesionService } from './services/sesion-service';

const authGuard = () => {
  const sesion = inject(SesionService);
  const router = inject(Router);

  if (!sesion.getUsuario()) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: '', component: Home, canActivate: [authGuard] }
];