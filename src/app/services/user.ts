import { Injectable } from '@angular/core';
import {IUser} from '../models/user'
@Injectable({
  providedIn: 'root',
})
export class User {
  user:IUser[]=[
    { userId:101,
      userFullName:'Shivakumar Somavarapu',
      userName:'shiva',
      email:'shiva123@gmail.com',
      password:'shiva',
      userPhone:'9876543210',
      userEmail:'shiva123@gmail.com',
      roleId:0
    },
    { userId:102,
      userFullName:'Trisha Krishnan',
      userName:'trisha',
      email:'3sha@gmail.com',
      password:'vijay',
      userPhone:'9876543211',
      userEmail:'3sha@gmail.com',
      roleId:1
    },
    { userId:103,
      userFullName:'Karupa',
      userName:'karupa',
      email:'antony@gmail.com',
      password:'vinay',
      userPhone:'9876543212',
      userEmail:'antony@gmail.com',
      roleId:1
    }
  ];
   getUsers(): IUser[] {
      return this.user;
    }
  
}
