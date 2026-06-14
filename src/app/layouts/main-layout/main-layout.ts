import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../shared/header/header';
import { Loader } from '../../shared/loader/loader';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    Loader
  ],
  templateUrl: './main-layout.html'
})
export class MainLayout {}