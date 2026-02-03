import { Routes } from '@angular/router';
import { FacturaComponent } from './factura/factura';

export const routes: Routes = [
  { path: '', redirectTo: '/factura', pathMatch: 'full' },
  { path: 'factura', component: FacturaComponent },
];
