import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StyleService {
  
  public sidebar = {
    "width": "0px"
  };

  public body = {
    "left": "0"
  };

  public isMenuOpen = false;

  constructor() { }
}
