import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LineaFactura {
  linea: number;
  cantidad: number;
  descripcion: string;
  precioUnitario: number;
  iva: number;
  subtotal: number;
  totalConIva: number;
}

export interface DatosFactura {
  numFactura: string;
  fecha: string;
  nif: string;
  nombre: string;
  direccion: string;
  email: string;
  telefono: string;
  cp: string;
  ciudad: string;
  provincia: string;
  lineas: LineaFactura[];
  base4: number;
  iva4: number;
  base10: number;
  iva10: number;
  base21: number;
  iva21: number;
  totalFactura: number;
}

@Injectable({
  providedIn: 'root',
})
export class FacturaService {
  private urlServicio = 'URL_DEL_SERVICIO_JAVA/grabarfactura';

  constructor(private http: HttpClient) {}

  grabarFactura(facturaData: DatosFactura): Observable<any> {
    return this.http.post<any>(this.urlServicio, facturaData);
  }
}
