import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio.component';
import { DetalleComponent } from './components/detalle/detalle.component';
import { MisPeliculasComponent } from './components/mis-peliculas/mis-peliculas.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'ver/:id', component: DetalleComponent },
  { path: 'favoritos', component: MisPeliculasComponent }
];