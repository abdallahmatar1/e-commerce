import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { Product } from '../cart/models/cart.interface';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../core/services/cart.service';
import { WhishlistService } from '../../core/services/whishlist.service';
import { RouterLink } from '@angular/router';
import { Shop } from './models/shop.interface';
import { NgxPaginationModule } from 'ngx-pagination'; // <-- import the module

@Component({
  selector: 'app-shop',
  imports: [RouterLink, NgxPaginationModule],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly whishlistService = inject(WhishlistService);
  private readonly toastrService = inject(ToastrService);
  pageSize = signal<number>(0); //limit
  cp = signal<number>(0); //currentPage
  total = signal<number>(0); //results

  productList = signal<Shop[]>([]);
  stars: number[] = [1, 2, 3, 4, 5];

  ngOnInit(): void {
    this.getProductsData();
  }
  getProductsData(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        console.log(res.data);
        this.productList.set(res.data);
        this.pageSize.set(res.metadata.limit);
        this.cp.set(res.metadata.currentPage);
        this.total.set(res.results);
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

  pageChange(num: number): void {
    this.productsService.getAllProducts(num).subscribe({
      next: (res) => {
        console.log(res.data);
        this.productList.set(res.data);
        this.pageSize.set(res.metadata.limit);
        this.cp.set(res.metadata.currentPage);
        this.total.set(res.results);
      },
    });
  }
}
