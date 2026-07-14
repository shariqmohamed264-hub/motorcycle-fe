import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    MatMenuModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  userName = '';
  role = '';

  private router = inject(Router);
  private service = inject(AuthService);

  ngOnInit(): void {

    this.userName =
    localStorage.getItem('userName') ?? '';

    this.role =
    localStorage.getItem('role') ?? '';
  }

  logout(): void {

    this.service.logout()
  .subscribe(() => {
    localStorage.clear();

    this.router.navigate(['/']);

  });

    localStorage.clear();

    this.router.navigate(['/']);
  }
}