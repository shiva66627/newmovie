import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {IUser} from '../models/user';
import { User } from '../services/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-users',
  standalone: true,
  imports: [RouterLink,CommonModule],
  templateUrl: './view-users.html',
  styleUrl: './view-users.css',
})
export class ViewUsers  implements OnInit{
 lstUser: IUser[] = [];
constructor(private UserService: User) {}

  ngOnInit(): void {
    this.lstUser = this.UserService.getUsers();
  }
}
