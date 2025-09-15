import { Routes } from '@angular/router';
import { Login } from './Components/login/login';
import { Signup } from './Components/signup/signup';
import { Home } from './Components/home/home';

export const routes: Routes = [
    { path: '', component: Home},
    { path: 'login', component: Login },
    { path: 'signup', component: Signup },
    { path: '**', redirectTo: '' }
];
