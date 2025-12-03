import { Component } from '@angular/core';
import {Board} from '../board/board';

@Component({
  selector: 'app-one-vs-one',
  imports: [
    Board
  ],
  templateUrl: './one-vs-one.html',
  styleUrl: './one-vs-one.scss',
})
export class OneVsOne {

}
