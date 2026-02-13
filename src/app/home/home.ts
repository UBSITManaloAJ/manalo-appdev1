import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  title: string = "My Angular Application";
  year: number = 2026;
  isStudent: boolean = true;

}

