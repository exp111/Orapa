import { Component } from '@angular/core';

@Component({
  selector: 'app-board',
  imports: [],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  width = 10;
  height = 8;

  letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  x = new Array(this.width);
  y = new Array(this.height);
}
