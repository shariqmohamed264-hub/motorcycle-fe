import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  login(request: any) {
    const apiUrl = `${environment.apiBaseUrl}/auth/login`;
    return this.http.post<any>(
      apiUrl,
      request
    );
  }

  register(request: any) {
    const apiUrl = `${environment.apiBaseUrl}/auth/register`;
    return this.http.post(
      apiUrl,
      request
    );
  }

  refreshToken() {

  return this.http.post<any>(
    `https://localhost:7036/api/auth/refresh`,
    {
      refreshToken:
        localStorage.getItem(
          'refreshToken'
        )
    });
}

logout() {
  localStorage.removeItem('token');
  return this.http.post(
    `https://localhost:7036/api/auth/logout`,
    {
      refreshToken:
        localStorage.getItem(
          'refreshToken'
        )
    });
}

  getRole(): string {

  return localStorage.getItem('role') ?? '';

}

getUserName(): string {
  return localStorage.getItem('userName') ?? '';
}


  getToken() {
    return localStorage.getItem('token');
  }

  isLoggedIn() {
    return !!this.getToken();
  }
}