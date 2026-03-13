import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PeliculaService } from '../../services/pelicula.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {
  categorias = ['Acción', 'Terror', 'Comedia'];

  constructor(private peliService: PeliculaService) {}

  ngOnInit(): void {}

  obtenerPelis(cat: string) {
    return this.peliService.getPeliculasPorCategoria(cat);
  }
}