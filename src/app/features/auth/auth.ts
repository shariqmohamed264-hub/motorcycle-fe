import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatAutocompleteModule } from '@angular/material/autocomplete';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [ReactiveFormsModule,
    CommonModule,
  FormsModule,
  MatTabsModule,
  MatCardModule,
  MatInputModule,
  MatIconModule
  ],
  templateUrl: './auth.html',
  styleUrl: './auth.scss'
})
export class Auth {

  isLoginMode = signal(true);

  private fb = inject(FormBuilder);
  private service = inject(AuthService);
  private router = inject(Router);

  loginForm = this.fb.group({
  email: [
    '',
    [
      Validators.required,
      Validators.email
    ]
  ],
  password: [
    '',
    [
      Validators.required,
      Validators.minLength(6)
    ]
  ]
});

  registerForm = this.fb.group({
  name: [
    '',
    [
      Validators.required,
      Validators.minLength(3)
    ]
  ],
  email: [
    '',
    [
      Validators.required,
      Validators.email
    ]
  ],
  password: [
    '',
    [
      Validators.required,
      Validators.minLength(6)
    ]
  ],
  confirmPassword: [
    '',
    Validators.required
  ]
});

  switchMode() {
    this.isLoginMode.update(value => !value);
  }

  login() {
    this.service.login(this.loginForm.value)
  .subscribe(response => {
    localStorage.setItem(
      'token',
      response.token
    );

    localStorage.setItem(
  'refreshToken',
  response.refreshToken);

    localStorage.setItem(
      'userName',
      response.userName
    );

    localStorage.setItem(
      'role',
      response.role
    );
    this.router.navigate(
      ['/home']
    );

  });
  }

  register() {
    const password =
    this.registerForm.value.password;

  const confirmPassword =
    this.registerForm.value.confirmPassword;

  if(password !== confirmPassword) {

    alert('Passwords do not match');

    return;
  }
    this.service.register(this.registerForm.value)
  .subscribe(() => {
    this.loginForm.reset();
    this.isLoginMode.update(value => !value);

  });
  }
}