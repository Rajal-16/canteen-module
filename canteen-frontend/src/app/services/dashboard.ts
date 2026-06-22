import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private http = inject(HttpClient);

  apiUrl = 'http://localhost:5000/api/dashboard';


  getStats() {
    return this.http.get(
      `${this.apiUrl}/stats`
    );

  }

  getRecentOrders() {

    return this.http.get(
      `${this.apiUrl}/recent-orders`
    );

  }

  getOrderItems(id: number) {

    return this.http.get(
      `${this.apiUrl}/${id}/items`
    );

  }
}

