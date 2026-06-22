import {Component,inject,OnInit,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector:'app-student-orders',
  standalone:true,
  imports:[CommonModule,Navbar],
  templateUrl:'./student-orders.html',
  styleUrl:'./student-orders.css'
})
export class StudentOrders implements OnInit {

  private cdr = inject(ChangeDetectorRef);

  private orderService =inject(OrderService);

  orders:any[] = [];

  ngOnInit(): void {

    this.loadOrders();

  }

  loadOrders() {

    this.orderService.getMyOrders()
      .subscribe({

        next:(res:any)=>{

          this.orders = res.data;

           this.cdr.detectChanges();

        },

        error:(err)=>{

          console.log(err);

        }

      });

  }

}