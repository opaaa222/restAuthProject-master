import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path:'',
    pathMatch:'full',
    redirectTo:'home'
  },
  {
    path: 'home',
    loadComponent:() => import('./home/home').then(m => m.Home)
  },
  {path:'register',
    loadComponent:() => import('./register/register').then(m => m.Register)

  },
  {path:'login',
    loadComponent:() => import('./login/login').then(m => m.Login)

  },

];

