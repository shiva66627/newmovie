import { Injectable } from '@angular/core';
import { IGenre } from '../models/genre';

@Injectable({
  providedIn: 'root',
})
export class GenreService {

  genres: IGenre[] = [
    { genreId: 1, genreCode: 'ROM', genreDesc: 'Romance' },
    { genreId: 2, genreCode: 'ACT', genreDesc: 'Action' },
    { genreId: 3, genreCode: 'HIS', genreDesc: 'Historical' },
    { genreId: 4, genreCode: 'THR', genreDesc: 'Thriller' }
  ];

  getGenres(): IGenre[] {
    return this.genres;
  }

  addGenre(genre: IGenre) {
    this.genres.push(genre);
  }
  // Edit the Genre
  editGenre(id:number, genre: IGenre)
{
    let existingGenre = this.genres.find(g => g.genreId == id);
    let index = this.genres.findIndex(g => g.genreId == id);

    console.log(`In service editGenre() : ${index}, ${existingGenre}`);

    if(existingGenre != null)
    {
        this.genres[index] = genre;
    }
    else
    {
        console.log(`Genre with id ${id} not found`);
    }
}
// delete genre
deleteGenre(id: number)
{
    let existingGenre = this.genres.find(g => g.genreId == id);
    let index = this.genres.findIndex(g => g.genreId == id);

    console.log(`In service deleteGenre() : ${index}, ${existingGenre}`);

    if(existingGenre != null)
    {
        this.genres.splice(index, 1);
    }
    else
    {
        console.log(`Genre with id ${id} not found`);
    }
}
}
