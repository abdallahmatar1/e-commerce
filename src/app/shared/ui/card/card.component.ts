import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../features/cart/models/cart.interface';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../core/services/cart.service';
import { ProductsService } from '../../../core/services/products.service';
import { WhishlistService } from '../../../core/services/whishlist.service';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  // private readonly productsService = inject(ProductsService);
  // private readonly cartService = inject(CartService);
  // private readonly whishlistService = inject(WhishlistService);
  // private readonly toastrService = inject(ToastrService);
  // stars: number[] = [1, 2, 3, 4, 5];
  // product = input.required<Product>();
  // addProduct(id: string): void {
  //   if (localStorage.getItem('socialToken')) {
  //     this.cartService.addProductToCart(id).subscribe({
  //       next: (res) => {
  //         console.log(res);
  //         if (res.status === 'success') {
  //           this.cartService.cartCount.set(res.numOfCartItems);
  //           this.toastrService.success(res.message, 'freshCart');
  //         }
  //       },
  //     });
  //   } else {
  //     this.toastrService.error('first Login', 'freshCatr');
  //   }
  // }
  // addProductWhishList(id: string): void {
  //   if (localStorage.getItem('socialToken')) {
  //     this.whishlistService.addProductWhishlist(id).subscribe({
  //       next: (res) => {
  //         console.log(res);
  //         if (res.status === 'success') {
  //           this.toastrService.success(res.message, 'freshCart');
  //         }
  //       },
  //     });
  //   }
  // }
}
