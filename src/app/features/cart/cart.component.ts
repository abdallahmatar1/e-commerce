import { ToastrService } from 'ngx-toastr';
import { Component, inject, OnInit, signal, PLATFORM_ID } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { Cart } from './models/cart.interface';
import { Router, RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  cartDetails = signal<Cart>({} as Cart);
  ngOnInit(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      this.getCartData();
    }
  }
  getCartData(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res.data);

        this.cartDetails.set(res.data);
      },
    });
  }
  deleteItem(id: string): void {
    this.cartService.removeProduct(id).subscribe({
      next: (res) => {
        console.log(res);
        if (res.status === 'success') {
          this.cartService.cartCount.set(res.numOfCartItems);
          this.cartDetails.set(res.data);

          this.toastrService.success(res.message, 'freshCart');
        }
      },
    });
  }
  updateItemCount(id: string, count: number): void {
    this.cartService.updatItemCount(id, count).subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetails.set(res.data);
      },
    });
  }
  clearAllItems(): void {
    this.cartService.clearAllItems().subscribe({
      next: (res) => {
        console.log(res);
        if (res.status === 'success') {
          this.cartService.cartCount.set(res.numOfCartItems);

          this.cartDetails.set(res.data);
          this.toastrService.success(res.message, 'freshCart');
        }
      },
    });
  }

  navigate(): void {
    this.router.navigate(['/']);
  }
}
