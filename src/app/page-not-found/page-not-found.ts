import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-page-not-found',
  styles: ``,
  template: ` <a routerLink="/home">home</a> `,
})
export class PageNotFound {}
