import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Contact } from './page/contact/contact';
import { Foods } from './page/food/food';
import { About } from './page/about/about';
import { Fooddetail} from './page/fooddetail/fooddetail';


export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'food',
    component: Foods,
  },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'contact',
    component: Contact,
  },
  {
    path: 'fooddetail/:id',
    component: Fooddetail,
  }


];