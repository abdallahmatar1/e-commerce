import { ToastrService } from 'ngx-toastr';
import { Component, inject, OnInit, signal } from '@angular/core';
import { WhishlistService } from '../../core/services/whishlist.service';
import { Wishlist } from './models/wishlist.interface';

@Component({
  selector: 'app-whishlist',
  imports: [],
  templateUrl: './whishlist.component.html',
  styleUrl: './whishlist.component.css',
})
export class WhishlistComponent implements OnInit {
  private readonly whishlistService = inject(WhishlistService);
  private readonly toastrService = inject(ToastrService);
  wishListDetails = signal<Wishlist[]>([]);
  ngOnInit(): void {
    this.getProduct();
  }
  getProduct(): void {
    this.whishlistService.getProductWishList().subscribe({
      next: (res) => {
        console.log(res.data);
        this.wishListDetails.set(res.data);
      },
    });
  }
  removeWhishList(id: string): void {
    this.whishlistService.removeWishList(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.toastrService.success(res.message, 'freshCart');
          this.getProduct();
        }
      },
    });
  }
}
