import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-checkaout',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './checkaout.component.html',
  styleUrl: './checkaout.component.css',
})
export class CheckaoutComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  cartId = signal<string>('');
  flag = signal<string>('cash');

  changeFlag(el: HTMLInputElement) {
    this.flag.set(el.value);
  }

  checkaout: FormGroup = this.fb.group({
    shippingAddress: this.fb.group({
      details: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      city: ['', [Validators.required]],
    }),
  });
  submitForm(): void {
    if (this.checkaout.valid) {
      if (this.flag() === 'cash') {
        console.log('cash');
        this.cartService.createCashOrder(this.cartId(), this.checkaout.value).subscribe({
          next: (res) => {
            console.log(res);
            if (res.status === 'success') {
              // navigate allOrders
              this.router.navigate(['/allorders']);
            }
          },
          error: (err) => {
            console.log(err);
          },
        });
      } else {
        console.log('visa');
        this.cartService.createVisa(this.cartId(), this.checkaout.value).subscribe({
          next: (res) => {
            console.log(res);
            if (res.status === 'success') {
              window.open(res.session.url, '_self');
            }
          },
          error: (err) => {
            console.log(err);
          },
        });
      }
    }
  }
  ngOnInit(): void {
    this.getCartId();
  }

  getCartId(): void {
    this.activatedRoute.paramMap.subscribe((parms) => {
      console.log(parms.get('id'));
      this.cartId.set(parms.get('id')!);
    });
  }
}
