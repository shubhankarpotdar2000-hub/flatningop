import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { ProductSearchService } from 'src/app/services/product-search.service';

@Component({
  selector: 'app-product-search',
  templateUrl: './product-search.component.html',
  styleUrls: ['./product-search.component.scss']
})
export class ProductSearchComponent implements OnInit {
searchControl : FormControl<any> = new FormControl()
productsArr : any[] = []

  constructor(
    private _productService : ProductSearchService
  ) { }

  ngOnInit(): void {
    this.onProductSearch()

  }


  onProductSearch(){
    this.searchControl.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap(val =>{
          return this._productService.fetchSearchedProducts(val)
        })
      )
        .subscribe({
          next : data =>{
            console.log(data);
            this.productsArr = data.products
            
          }
        })
  }

}
