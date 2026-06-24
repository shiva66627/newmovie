import { Routes } from '@angular/router';
import { ViewGenre } from './view-genre/view-genre';
import {AddGenre} from './add-genre/add-genre'
import { Homecomponent } from './homecomponent/homecomponent';
import { EditGenre } from './edit-genre/edit-genre';
import { DeleteGenre } from './delete-genre/delete-genre';
import { ViewMovie } from './view-movie/view-movie';
import { AddMovie } from './add-movie/add-movie';
import { EditMovie } from './edit-movie/edit-movie';
import { DeleteMovie } from './delete-movie/delete-movie';
import { ViewUsers } from './view-users/view-users';
import { AddUser } from './add-user/add-user';
import { EditUser } from './edit-user/edit-user';
import { DeleteUser } from './delete-user/delete-user';
import { ViewGenreApi } from './view-genre-api/view-genre-api';
import { EditGenreApi } from './edit-genre-api/edit-genre-api';
import { DeleteGenreApi } from './delete-genre-api/delete-genre-api';
import { AddGenreApi } from './add-genre-api/add-genre-api';
import { Login } from './login/login';

export const routes: Routes = [
       {path:'Viewgenre',component:ViewGenre},
        {path:'ViewgenreApi',component:ViewGenreApi},
              {path:'Viewusers',component:ViewUsers},

   {path:'Addgenre',component:AddGenre},
      {path:'Adduser',component:AddUser},

{ path: 'Editgenre/:id', component: EditGenre },
{path:'Edituser/:id',component:EditUser},

   {path:'Homecomponent',component:Homecomponent},
    {path:'home', redirectTo: 'Homecomponent', pathMatch: 'full'},
{path:'Deletegenre/:id',component:DeleteGenre},
{path:'DeleteUser/:id',component:DeleteUser},
{path:'Viewmovie',component:ViewMovie},
{path:'Addmovie',component:AddMovie},

{path:'Editmovie/:id',component:EditMovie},
{path:'Deletemovie/:id',component:DeleteMovie},
{path:'edit-genre-api/:id',component:EditGenreApi},
{path:'delete-genre-api/:id',component:DeleteGenreApi},
{path:'add-genre-api',component:AddGenreApi},
{path:'login',component:Login}

];



