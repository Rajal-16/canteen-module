import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  private http = inject(HttpClient);

  apiUrl = 'http://localhost:5000/api/foods';

 getFoods() {

    return this.http.get(
      this.apiUrl
    );

  }

  addFood(formData: any) {

  return this.http.post(
    this.apiUrl,
   formData
  );

}

  updateFood(id: number, data: any) {

  return this.http.put(
    `${this.apiUrl}/${id}`,
    data
  );

}

  getFoodById(id: number) {

  return this.http.get(
    `${this.apiUrl}/${id}`
  );

}

  deleteFood(id: number) {

  return this.http.delete(
    `${this.apiUrl}/${id}`
  );

}

getFilteredFoods(params: any) {

  return this.http.get(
    `${this.apiUrl}/filter`,
    {
      params
    }
  );

}


deleteAllFoods() {

  return this.http.delete(
    `${this.apiUrl}/delete-all`
  );

}

}