import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PeliculaService } from '../../services/pelicula.service';

@Component({
  selector: 'app-mis-peliculas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mis-peliculas.component.html',
  styleUrls: ['./mis-peliculas.component.css']
})
export class MisPeliculasComponent implements OnInit {
  peliculasGuardadas: any[] = [];

  constructor(private peliService: PeliculaService) {}

  ngOnInit(): void {
    this.peliculasGuardadas = this.peliService.getFavoritas();
  }

  borrarLista(): void {
    if (confirm('¿Quieres vaciar tu lista de favoritos?')) {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem('misPeliculas');
        this.peliculasGuardadas = [];
      }
    }
  }
}