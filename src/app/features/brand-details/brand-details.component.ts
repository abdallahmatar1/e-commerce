import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BrandsService } from '../../core/services/brands.service';
import { BrandDetails } from './models/brand-details.interface';

@Component({
  selector: 'app-brand-details',
  imports: [RouterLink],
  templateUrl: './brand-details.component.html',
  styleUrl: './brand-details.component.css',
})
export class BrandDetailsComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly brandsService = inject(BrandsService);
  private readonly activatedRoute = inject(ActivatedRoute);
  brandDetails = signal<BrandDetails>({} as BrandDetails);

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.getbrandsDetails(params.get('id')!);
    });
  }
  getbrandsDetails(id: string): void {
    this.brandsService.getSpecificBrands(id).subscribe({
      next: (res) => {
        console.log(res.data);
        this.brandDetails.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  navigarToProduct(): void {
    this.router.navigate(['/']);
  }
  navigarToBrands(): void {
    this.router.navigate(['/brands']);
  }
}
