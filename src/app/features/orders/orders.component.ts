import { Component, inject, OnInit, signal } from '@angular/core';
import { OrderService } from '../../core/services/order.service';
import { ActivatedRoute } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-orders',
  imports: [],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class OrdersComponent implements OnInit {
  private readonly orderService = inject(OrderService);
  private readonly activatedRoute = inject(ActivatedRoute);
  orderDetails = signal<object[]>([]);

  ngOnInit(): void {
    // const token = localStorage.getItem('socialToken');
    // const userData: any = jwtDecode(token as string);
    // console.log('Decoded Token:', userData);
  }
  getorder(id: string): void {
    this.orderService.getallOrders(id).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
