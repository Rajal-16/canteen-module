import { Component,OnInit,inject,ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { FoodService } from '../../services/food';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-food-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    Navbar
  ],
  templateUrl: './food-list.html',
  styleUrl: './food-list.css'
})
export class FoodList implements OnInit {

  private foodService = inject(FoodService);
  private cdr = inject(ChangeDetectorRef);

  foods: any[] = [];

  searchText = '';

  searchId = '';
  searchFoodName = '';
  searchDescription = '';
  searchPrice = '';

  currentPage = 1;
  itemsPerPage = 5;
  totalPages = 1;

  sortBy = 'id';
  sortOrder = 'ASC';

  selectedFoods: number[] = [];

  role = localStorage.getItem('role');

  private searchSubject = new Subject<string>();

  ngOnInit(): void {

    this.loadFoods();

    this.searchSubject
      .pipe(
        debounceTime(1000)
      )
      .subscribe(() => {

        this.currentPage = 1;

        this.loadFoods();

      });

  }

  loadFoods() {

    this.foodService
      .getFilteredFoods({

        page: this.currentPage,
        limit: this.itemsPerPage,

        globalSearch: this.searchText,

        id: this.searchId,
        foodName: this.searchFoodName,
        description: this.searchDescription,
        price:this.searchPrice,

        sortBy: this.sortBy,
        sortOrder: this.sortOrder

      })
      .subscribe({

        next: (res: any) => {

          this.foods = res.data;

          this.totalPages = res.totalPages;

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  searchFoods() {

    this.searchSubject.next('global/inline');

  }

  sort(column: string) {

    if (this.sortBy === column) {

      this.sortOrder =
        this.sortOrder === 'ASC'
          ? 'DESC'
          : 'ASC';

    } else {

      this.sortBy = column;
      this.sortOrder = 'ASC';

    }

    this.loadFoods();

  }

  prevPage() {

    if (this.currentPage > 1) {

      this.currentPage--;

      this.selectedFoods = [];

      this.loadFoods();

    }

  }

  nextPage() {

    if (this.currentPage < this.totalPages) {

      this.currentPage++;

      this.selectedFoods = [];

      this.loadFoods();

    }

  }

  isSelected(id: number): boolean {

    return this.selectedFoods.includes(id);

  }

  isAllSelected(): boolean {

    return (
      this.foods.length > 0 &&
      this.foods.every(food =>
        this.selectedFoods.includes(food.id)
      )
    );

  }

  toggleSelection(
    id: number,
    event: any
  ) {

    if (event.target.checked) {

      if (
        !this.selectedFoods.includes(id)
      ) {

        this.selectedFoods.push(id);

      }

    } else {

      this.selectedFoods = this.selectedFoods.filter(
          foodId => foodId !== id
        );

    }

  }

  toggleSelectAll(event: any) {

    if (event.target.checked) {

      this.selectedFoods =
        this.foods.map(
          food => food.id
        );

    } else {

      this.selectedFoods = [];

    }

  }

  deleteFood(id: number) {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete this food?'
      );

    if (!confirmDelete) {
      return;
    }

    this.foodService
      .deleteFood(id)
      .subscribe({

        next: () => {

          alert('Food Deleted');

          this.loadFoods();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }


  deleteSelectedFoods() {

    if (
      this.selectedFoods.length === 0
    ) {

      alert(
        'Please select food items'
      );

      return;

    }

    const confirmDelete =
      confirm(
        `Delete ${this.selectedFoods.length} selected food(s)?`
      );

    if (!confirmDelete) {
      return;
    }

    this.selectedFoods.forEach(id => {

      this.foodService
        .deleteFood(id)
        .subscribe({

          next: () => { },

          error: err => {
            console.log(err);
          }

        });

    });

    alert('Selected foods deleted');

    this.selectedFoods = [];

    this.loadFoods();

  }

  deleteAllFoods() {

    const confirmDelete = confirm(

      'Are you sure you want to delete ALL food items? This action cannot be undone.'

    );

    if (!confirmDelete) {
      return;
    }

    this.foodService
      .deleteAllFoods()
      .subscribe({

        next: (res: any) => {

          alert(res.message);

          this.selectedFoods = [];

          this.currentPage = 1;

          this.loadFoods();

        },

        error: (err) => {

          console.log(err);

          alert('Failed to delete foods');

        }

      });

  }

}