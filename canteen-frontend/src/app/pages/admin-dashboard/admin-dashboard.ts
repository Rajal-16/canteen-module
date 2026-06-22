import { Component,inject,OnInit,ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule,Navbar],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})

export class AdminDashboard implements OnInit {

  private dashboardService = inject(DashboardService);
  private cdr = inject(ChangeDetectorRef);

  totalUsers = 0;
  totalFoods = 0;
  totalOrders = 0;
  totalRevenue = 0;

  recentOrders: any[] = [];

  ngOnInit(): void {

    this.loadStats();

    this.loadRecentOrders();

  }

  loadStats() {

    this.dashboardService
      .getStats()
      .subscribe({

        next: (res: any) => {

          console.log('Dashboard Stats:', res);

          this.totalUsers = res.data.totalUsers;
          this.totalFoods = res.data.totalFoods;
          this.totalOrders = res.data.totalOrders;
          this.totalRevenue = res.data.totalRevenue;

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  loadRecentOrders() {

    this.dashboardService
      .getRecentOrders()
      .subscribe({

        next: (res: any) => {

          console.log('Recent Orders:', res);

          this.recentOrders = [...res.data];

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

 
}