import { Component } from '@angular/core';

interface User {
  name: string;
  email: string;
  age: number;
  location: string;
  bio: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  user: User = {
    name: "Abraham James Manalo",
    email: "abraham@email.com",
    age: 20,
    location: "Philippines",
    bio: "BSIT Student learning Angular"
  };

}
