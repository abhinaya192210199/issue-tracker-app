import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl = 'http://localhost:7034/api'; // change if needed

  constructor(private http: HttpClient) {}

  getIssues() {
    return this.http.get(`${this.baseUrl}/issues`);
  }

  addIssue(data: any) {
    return this.http.post(`${this.baseUrl}/issues`, data);
  }

  updateIssue(id: number, data: any) {
    return this.http.put(`${this.baseUrl}/issues/${id}`, data);
  }
}