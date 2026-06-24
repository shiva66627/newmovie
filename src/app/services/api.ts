import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IGenre } from '../models/genre';   // Update the path according to your project

@Injectable({
  providedIn: 'root',
})
export class Api {

  constructor(private http: HttpClient) {}

  getGenres(): Observable<IGenre[]> {
    return this.http.get<IGenre[]>(
      'https://localhost:7064/api/Genre'
    );
  }
// Update/Add these in your Api class
getGenreById(id: number): Observable<IGenre> {
  return this.http.get<IGenre>(`https://localhost:7064/api/Genre/${id}`);
}

updateGenre(id: number, genre: IGenre): Observable<void> {
  return this.http.put<void>(`https://localhost:7064/api/Genre/${id}`, genre);
}

deleteGenre(id: number): Observable<void> {
  return this.http.delete<void>(`https://localhost:7064/api/Genre/${id}`);
}

addGenre(genre: IGenre): Observable<IGenre> {
  return this.http.post<IGenre>('https://localhost:7064/api/Genre', genre);
}

}