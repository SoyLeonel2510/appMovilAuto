import { Routes } from '@angular/router';
import { PermissionGuard } from './guard/permission.guard';
import { LoginGuard } from './guard/login.guard';


export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full',
  },
  {
    path: 'welcome',
    loadComponent: () => import('./welcome/welcome.page').then( m => m.WelcomePage),
    canActivate: [LoginGuard],
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage),
    canActivate: [LoginGuard],
  },
  {
    path: 'registro',
    loadComponent: () => import('./registro/registro.page').then( m => m.RegistroPage)
  },
  {
    path: 'principal',
    loadComponent: () => import('./principal/principal.page').then( m => m.PrincipalPage)
  },
  {
    path: 'registroauto',
    loadComponent: () => import('./registroauto/registroauto.page').then( m => m.RegistroautoPage)
  },
  {
    path: 'person',
    loadComponent: () => import('./persons/persons.page').then( m => m.PersonsPage),
    canActivate: [PermissionGuard],
  },
  {
    path: 'editauto',
    loadComponent: () => import('./editauto/editauto.page').then( m => m.EditautoPage),
  },
  {
    path: 'searchauto',
    loadComponent: () => import('./searchauto/searchauto.page').then( m => m.SearchautoPage)
  },
  {
    path: 'prueba/:id',
    loadComponent: () => import('./prueba/prueba.page').then( m => m.PruebaPage)
  },
  { 
    path: '**', redirectTo: 'registro-auto', pathMatch: 'full' 
  },
  {
    path: 'reserva',
    loadComponent: () => import('./reserva/reserva.page').then( m => m.ReservaPage)
  }

    
];
