import { Component, AfterViewInit, PLATFORM_ID, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar-daisy',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar-daisy.html',
  styleUrl: './navbar-daisy.css',
})
export class NavbarDaisy {
 
}
