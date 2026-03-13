import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router'; // Para leer el ID de la URL
import { PeliculaService } from '../../services/pelicula.service';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.css']
})
export class DetalleComponent implements OnInit {
  pelicula: any;

  constructor(
    private route: ActivatedRoute,
    private peliService: PeliculaService
  ) {}

  ngOnInit(): void {
    // Obtenemos el ID que viene en la ruta (ej: /ver/1)
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.pelicula = this.peliService.getPeliculaById(id);
  }

  // Esta función se activa al dar clic en el botón "Ver" de esta página
  procesarGuardado(): void {
    this.peliService.guardarPelicula(this.pelicula);
    alert('Película guardada en "Mis Películas"');
  }
}