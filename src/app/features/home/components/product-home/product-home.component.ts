import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../../../core/services/products.service';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WhishlistService } from '../../../../core/services/whishlist.service';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { Product } from '../../../cart/models/cart.interface';
import { Shop } from '../../../shop/models/shop.interface';
// import { NgxPaginationModule } from 'ngx-pagination'; // <-- import the module

@Component({
  selector: 'app-product-home',
  imports: [RouterLink],
  templateUrl: './product-home.component.html',
  styleUrl: './product-home.component.css',
})
export class ProductHomeComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly whishlistService = inject(WhishlistService);

  private readonly toastrService = inject(ToastrService);
  stars: number[] = [1, 2, 3, 4, 5];
  productList = signal<Shop[]>([]);
  ngOnInit(): void {
    this.getProductData();
  }
  getProductData(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.productList.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  addProduct(id: string): void {
    if (localStorage.getItem('socialToken')) {
      this.cartService.addProductToCart(id).subscribe({
        next: (res) => {
          console.log(res);
          if (res.status === 'success') {
            this.cartService.cartCount.set(res.numOfCartItems);
            this.toastrService.success(res.message, 'freshCart');
          }
        },
      });
    } else {
      this.toastrService.error('first Login', 'freshCatr');
    }
  }

  addProductWhishList(id: string): void {
    if (localStorage.getItem('socialToken')) {
      this.whishlistService.addProductWhishlist(id).subscribe({
        next: (res) => {
          console.log(res);
          if (res.status === 'success') {
            this.toastrService.success(res.message, 'freshCart');
          }
        },
      });
    }
  }
}
