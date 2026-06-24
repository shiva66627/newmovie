import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddGenre } from './add-genre/add-genre';
import { ViewGenre } from './view-genre/view-genre';
import { Homecomponent } from './homecomponent/homecomponent';
import { EditGenre } from './edit-genre/edit-genre';
import { DeleteGenre } from './delete-genre/delete-genre';
import { ViewMovie } from './view-movie/view-movie';
import { AddMovie } from './add-movie/add-movie';
import { DeleteMovie } from './delete-movie/delete-movie';
import { EditMovie } from './edit-movie/edit-movie';
import { ViewUsers } from './view-users/view-users';
import { ViewGenreApi } from './view-genre-api/view-genre-api';
import { EditGenreApi } from './edit-genre-api/edit-genre-api';
import { DeleteGenreApi } from './delete-genre-api/delete-genre-api';
import { AddGenreApi } from './add-genre-api/add-genre-api';
import { Login } from './login/login';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [
    RouterOutlet, AddGenre, ViewGenre, Homecomponent, EditGenre, DeleteGenre,
    ViewMovie, AddMovie, DeleteMovie, EditMovie, ViewUsers, ViewGenreApi,
    EditGenreApi, DeleteGenreApi, AddGenreApi, Login
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MovieApp');
}



