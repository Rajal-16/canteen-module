import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private http = inject(HttpClient);

  apiUrl = 'http://localhost:5000/api/orders';

  placeOrder(items: any[]) {

    return this.http.post(

      this.apiUrl,

      { items }

    );

  }

  getMyOrders() {

  return this.http.get(

    `${this.apiUrl}/my-orders`

  
  );

}

getAllOrders() {

  return this.http.get(
    this.apiUrl
  );

}

getOrderItems(id:number) {

  return this.http.get(
    `${this.apiUrl}/${id}/items`
  );

}

updateStatus(
  id:number,
  status:string
) {

  return this.http.put(

    `${this.apiUrl}/${id}/status`,

    { status }

   
  );

}

getFilteredOrders(params: any) {

  return this.http.get(
    `${this.apiUrl}/filter`,
    {
      params
    }
  );

}

}