import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DatosService {
  private urlBase = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) { }

  // Obtiene la lista de pokemones
  getPokemons(limit: number = 20): Observable<any> {
    return this.http.get(`${this.urlBase}/pokemon?limit=${limit}`);
  }

  // Obtiene imagen y detalles técnicos
  getPokemonDetail(url: string): Observable<any> {
    return this.http.get(url);
  }

  // Obtiene la descripción (flavor text) desde 'species'
  getPokemonDescription(id: number): Observable<any> {
    return this.http.get(`${this.urlBase}/pokemon-species/${id}`);
  }
}