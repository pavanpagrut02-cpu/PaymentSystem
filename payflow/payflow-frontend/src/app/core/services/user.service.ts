import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { UserProfile } from '../../shared/models/auth.models';
import { ApiResponse } from '../../shared/models/api-response.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  getUserById(userId: string): Observable<UserProfile> {
    return this.http.get<ApiResponse<UserProfile>>(`/api/users/${userId}`).pipe(
      map(res => res.data)
    );
  }
}
