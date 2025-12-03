import {Routes} from '@angular/router';
import {Menu} from '../menu/menu';
import {OneVsOne} from '../one-vs-one/one-vs-one';

export const routes: Routes = [
  {
    path: '1vs1',
    component: OneVsOne
  },
  {
    path: "**",
    component: Menu
  }
];
