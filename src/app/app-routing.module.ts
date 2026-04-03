import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductSearchComponent } from './components/product-search/product-search.component';
import { ShowsSearchComponent } from './components/shows-search/shows-search.component';

const routes: Routes = [
  {
    path: 'home',
    component :HomeComponent
  },
  {
    path: '',
    component : HomeComponent
  },
  {
    path: 'product-search',
    component : ProductSearchComponent
  },
  {
    path : 'shows-search',
    component : ShowsSearchComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
