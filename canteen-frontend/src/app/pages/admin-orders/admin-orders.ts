import { Component,OnInit,inject,ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { OrderService } from '../../services/order';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule,FormsModule,Navbar],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css'
})
export class AdminOrders implements OnInit {

  private orderService = inject(OrderService);
  private cdr = inject(ChangeDetectorRef);

  orders: any[] = [];

  currentPage = 1;
  totalPages = 1;
  itemsPerPage = 5;

  searchText = '';

  searchId = '';
  searchName = '';
  searchAmount = '';
  searchStatus = '';
  searchDate = '';

  sortBy = 'created_at';
  sortOrder = 'DESC';

  private searchSubject = new Subject<string>();

  ngOnInit(): void {

    this.loadOrders();

    this.searchSubject
      .pipe(
        debounceTime(1000)
      )
      .subscribe(() => {

        this.currentPage = 1;

        this.loadOrders();

      });

  }

  loadOrders() {

    this.orderService
      .getFilteredOrders({

        page: this.currentPage,
        limit: this.itemsPerPage,

        globalSearch: this.searchText,

        id: this.searchId,
        name: this.searchName,
        amount: this.searchAmount,
        status: this.searchStatus,
        date: this.searchDate,

        sortBy: this.sortBy,
        sortOrder: this.sortOrder

      })
      .subscribe({

        next: (res: any) => {

          this.orders = res.data;

          this.totalPages = res.totalPages;

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  searchFoods() {

    this.searchSubject.next("global/inline");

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

    this.loadOrders();

  }

  prePage() {

    if (this.currentPage > 1) {

      this.currentPage--;

      this.loadOrders();

    }

  }

  nextPage() {

    if (this.currentPage < this.totalPages) {

      this.currentPage++;

      this.loadOrders();

    }

  }

  markCompleted(id: number) {

    const confirmResult =
      confirm(
        'Are you sure you want to mark this order completed?'
      );

    if (!confirmResult) {
      return;
    }

    this.orderService
      .updateStatus(
        id,
        'Completed'
      )
      .subscribe({

        next: () => {

          this.loadOrders();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}