import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import{UserDetails} from './user-details/user-details';

export const routes: Routes = [
  { path: '', redirectTo: 'about', pathMatch: 'full' }, // default page
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'user-details', component: UserDetails },
];