import { Injectable } from '@angular/core';
import { IMovie } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class Movie {
  movies:IMovie[]=[
    { movieId: 1,
  movieTitle: "bahubali",
  movieGenre: "histo",
  movieRating: 5,
  movieReleaseDate: new Date('12-01-2018'),
  movieEarnings: 2500000,},
    { movieId: 2,
  movieTitle: "Puspa",
  movieGenre: "thriller",
  movieRating: 6,
  movieReleaseDate: new Date('2024-01-23'),
  movieEarnings: 56500000,},
    { movieId: 3,
  movieTitle: "Chaava",
  movieGenre: "histo",
  movieRating: 8,
  movieReleaseDate: new Date('2025-01-13'),
  movieEarnings: 5900000,},
   { movieId: 4,
  movieTitle: "love2day",
  movieGenre: "Romatic",
  movieRating: 8,
  movieReleaseDate: new Date('2012-01-14'),
  movieEarnings: 5900000,}
  ];
  getMovies(): IMovie[] {
      return this.movies;
    }
  
    addMovie(movie: IMovie) {
       this.movies.push(movie);
     }
      editMovie(id:number, movie: IMovie)
     {
         let existingMovie = this.movies.find(m=> m.movieId == id);
         let index = this.movies.findIndex(m =>m.movieId == id);
     
         console.log(`In service editGenre() : ${index}, ${existingMovie}`);
     
         if(existingMovie != null)
         {
             this.movies[index] = movie;
         }
         else
         {
             console.log(`Genre with id ${id} not found`);
         }
     }
     deleteMovie(id: number)
{
    let existingMovie = this.movies.find(m => m.movieId == id);
    let index = this.movies.findIndex(m => m.movieId == id);

    console.log(`In service deleteGenre() : ${index}, ${existingMovie}`);

    if(existingMovie != null)
    {
        this.movies.splice(index, 1);
    }
    else
    {
        console.log(`Movie with id ${id} not found`);
    }
}
}
