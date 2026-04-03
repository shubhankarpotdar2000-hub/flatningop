import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductSearchService {
private readonly BASE_URL :string = environment.PRODUCT_URL
private readonly SEARCH_URL : string = `${this.BASE_URL}/product/search` 
  constructor(
    private _httpclient : HttpClient
  ) { }

  fetchSearchedProducts(query : string): Observable<any>{
    let params = new HttpParams().set('q', query)
    return this._httpclient.get(this.SEARCH_URL,{params})
  }
}
