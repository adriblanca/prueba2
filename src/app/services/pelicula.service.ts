import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PeliculaService {

  private cartelera = [
    // --- ACCIÓN (5) ---
    { id: 1, titulo: 'John Wick', categoria: 'Acción', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Un exasesino busca venganza.' },
    { id: 2, titulo: 'Mad Max', categoria: 'Acción', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Persecución en un mundo post-apocalíptico.' },
    { id: 3, titulo: 'Top Gun', categoria: 'Acción', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Pilotos de élite en misiones de alto riesgo.' },
    { id: 4, titulo: 'Gladiador', categoria: 'Acción', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Un general traicionado lucha por su libertad.' },
    { id: 5, titulo: 'Spider-Man', categoria: 'Acción', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Aventuras épicas en el multiverso.' },

    // --- TERROR (5) ---
    { id: 6, titulo: 'El Conjuro', categoria: 'Terror', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Investigadores enfrentan una presencia oscura.' },
    { id: 7, titulo: 'It (Eso)', categoria: 'Terror', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Un payaso que se alimenta del miedo.' },
    { id: 8, titulo: 'Scream', categoria: 'Terror', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Un asesino enmascarado acecha a un grupo.' },
    { id: 9, titulo: 'El Exorcista', categoria: 'Terror', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Una niña poseída y la lucha por su alma.' },
    { id: 10, titulo: 'Sinister', categoria: 'Terror', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Cintas misteriosas revelan crímenes aterradores.' },

    // --- COMEDIA (5) ---
    { id: 11, titulo: 'Shrek', categoria: 'Comedia', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Un ogro que rescata a una princesa.' },
    { id: 12, titulo: 'Minions', categoria: 'Comedia', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Pequeños seres en busca del villano perfecto.' },
    { id: 13, titulo: 'Super cool', categoria: 'Comedia', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Tres amigos en una fiesta inolvidable.' },
    { id: 14, titulo: 'Ted', categoria: 'Comedia', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Un oso de peluche con mucha actitud.' },
    { id: 15, titulo: 'Kung Fu Panda', categoria: 'Comedia', img: 'https://upload.wikimedia.org/wikipedia/en/7/76/Kungfupanda.jpg', desc: 'Un panda que entrena para ser un guerrero.' }
  ];

  constructor() { }

  getPeliculasPorCategoria(categoria: string) {
    return this.cartelera.filter(p => p.categoria === categoria);
  }

  getPeliculaById(id: number) {
    return this.cartelera.find(p => p.id === id);
  }

  getFavoritas() {
    if (typeof window !== 'undefined' && window.localStorage) {
      return JSON.parse(localStorage.getItem('misPeliculas') || '[]');
    }
    return [];
  }

  guardarPelicula(pelicula: any) {
    if (typeof window !== 'undefined' && window.localStorage) {
      let favoritas = this.getFavoritas();
      if (!favoritas.find((p: any) => p.id === pelicula.id)) {
        favoritas.push(pelicula);
        localStorage.setItem('misPeliculas', JSON.stringify(favoritas));
      }
    }
  }
}