import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatosService } from '../../services/datos.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {
  pokemonList: any[] = [];

  constructor(private pokemonService: DatosService) {}

  ngOnInit(): void {
    this.pokemonService.getPokemons(30).subscribe((res: any) => {
      res.results.forEach((p: any) => {
        // 1. Obtener detalles (Imagen)
        this.pokemonService.getPokemonDetail(p.url).subscribe((details: any) => {
          // 2. Obtener especie (Descripción)
          this.pokemonService.getPokemonDescription(details.id).subscribe((species: any) => {
            const entry = species.flavor_text_entries.find(
              (text: any) => text.language.name === 'es'
            );
            
            // 3. Guardar solo lo necesario
            this.pokemonList.push({
              imagen: details.sprites.other['official-artwork'].front_default,
              descripcion: entry ? entry.flavor_text.replace(/[\n\f]/g, ' ') : 'Sin descripción.'
            });
          });
        });
      });
    });
  }
}