import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../../../core/services/products.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-home',
  imports: [RouterLink],
  templateUrl: './product-home.component.html',
  styleUrl: './product-home.component.css',
})
export class ProductHomeComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  stars: number[] = [1, 2, 3, 4, 5];
  productList = signal<Product[]>([]);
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
}
