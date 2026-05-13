import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoriesService } from '../../core/services/categories.service';
import { Category } from './models/category.interface';

@Component({
  selector: 'app-category-details',
  imports: [],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.css',
})
export class CategoryDetailsComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly categoriesService = inject(CategoriesService);
  categoryDetails = signal<Category>({} as Category);
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.getSpeficiCategory(params.get('id')!);
    });
  }
  getSpeficiCategory(id: string): void {
    this.categoriesService.getSpeficiCategory(id).subscribe({
      next: (res) => {
        console.log(res.data);
        this.categoryDetails.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  navigarToProduct(): void {
    this.router.navigate(['/']);
  }
}
