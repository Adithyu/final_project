import { Component } from '@angular/core';
import { Fakeapi } from "../../fakeapi";
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fooddetail',
  imports: [CommonModule],
  templateUrl: './fooddetail.html',
  styleUrl: './fooddetail.css',
})
export class Fooddetail {

  fooddetail: any;

  id:any;

  constructor(
    private api: Fakeapi,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {

    this.id = this.route.snapshot.paramMap.get('id');

    this.api.getfoodlistById(this.id).subscribe((res: any) => {

      this.fooddetail = res.meals[0];

      console.log(this.fooddetail);

      this.cdr.detectChanges();

    });

  }

}