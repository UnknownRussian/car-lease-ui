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

  public menuBtns = [
    {
      value: "Home",
      path: "/",
      isOnPage: true,
      classes: ["btn","selected"]
    },
    {
      value: "Companies",
      path: "/company",
      isOnPage: false,
      classes: ["btn",]
    },
    {
      value: "Vehicles",
      path: "/vehicle",
      isOnPage: false,
      classes: ["btn",]
    },
    {
      value: "Profile",
      path: "/profile",
      isOnPage: false,
      classes: ["btn"]
    }
  ];

  constructor() { }
}
