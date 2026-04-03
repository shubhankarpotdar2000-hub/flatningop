import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs';
import { ShowsService } from 'src/app/services/shows.service';

@Component({
  selector: 'app-shows-search',
  templateUrl: './shows-search.component.html',
  styleUrls: ['./shows-search.component.scss']
})
export class ShowsSearchComponent implements OnInit {

searchControl : FormControl<any> = new FormControl()

showsArr : any[] = []

// showService = new ShowsService()
  constructor(
    private _showservice : ShowsService
  ) { }

  ngOnInit(): void {
    this.onSearch()
  }


  onSearch(){
    this.searchControl.valueChanges
        .pipe(
          tap(val => { console.log(val);
          }),
          debounceTime(400),
          distinctUntilChanged(),
          switchMap(val =>{
            return this._showservice.fetchSearchshows(val)
          })
        )
        .subscribe({
          next : data =>{
            console.log(data);
               
          }
        })
  }

  // onSearch(){
  //   this.searchControl.valueChanges
  //   .subscribe(val =>{
  //     // console.log(val);
  //     this._showservice.fetchSearchshows(val)
  //     .subscribe({
  //       next: data =>{
  //         console.log(data);
          
  //       }
  //     })
      
  //   })
  // }

}
