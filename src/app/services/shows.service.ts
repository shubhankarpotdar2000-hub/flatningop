import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ShowsService {
  SHOWS_URL : string = environment.SHOWS_BASE_URL
  SEARCH_URL : string = `${this.SHOWS_URL}/search/shows`


  constructor(
    private _http : HttpClient
  ) { }

  fetchSearchshows(query : string){
    // let URL  = `${this.SEARCH_URL}/q = ${query}`
    let params = new HttpParams().set('q',query)
    return this._http.get(this.SEARCH_URL, {
      params : params
    })
  }
}
