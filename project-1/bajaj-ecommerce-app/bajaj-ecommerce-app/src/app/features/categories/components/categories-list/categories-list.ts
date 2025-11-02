import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Category } from '../../models/category';
import { SliceGroupsPipe } from '../../../../pipes/slice-groups-pipe';
import { CategoriesApi } from '../../services/categories-api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'bajaj-categories-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories-list.html',
  styleUrl: './categories-list.css',
})
export class CategoriesList implements OnInit, OnDestroy {
  private categoriesApi = inject(CategoriesApi);
  private _router = inject(Router);

  private _categoriesServiceSubscription: Subscription;
  protected categories: Category[] = [];
  ngOnInit(): void {
    this._categoriesServiceSubscription = this.categoriesApi.getAllCategories().subscribe({
      next: (data) => {
        console.log(data);
        this.categories = data.categories;
        // this.filteredEvents = [...this.events];
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  goToCategory(categoryName: string) {
    // Navigate to products page with query param
    this._router.navigate(['/products'], { queryParams: { category: categoryName } });
  }

  ngOnDestroy(): void {
    if (this._categoriesServiceSubscription) {
      this._categoriesServiceSubscription.unsubscribe();
    }
  }

  protected pageNumber: number = 1;

  protected pageSize: number = 2;
}
