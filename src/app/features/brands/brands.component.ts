import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { BrandsService } from '../../core/services/brands.service';
import { Brands } from './models/brands.interface';
import { Router, RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent implements OnInit {
  private readonly brandsService = inject(BrandsService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly router = inject(Router);

  brandsDetails = signal<Brands[]>([]);
  ngOnInit(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      this.getAllBrands();
    }
  }
  getAllBrands(): void {
    this.brandsService.getAllBrands().subscribe({
      next: (res) => {
        console.log(res.data);
        this.brandsDetails.set(res.data);
      },
    });
  }
}
