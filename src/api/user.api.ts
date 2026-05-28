import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_URLS } from './api.urls';
import { UserResponse } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class UserApi {

    private http = inject(HttpClient);

    getUsers(): Observable<UserResponse> {
        return this.http.get<UserResponse>(API_URLS.USERS);
    }
}