import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {

  constructor(private http: HttpClient) { }

  reserva(dias:string,fechainicio:string,fechafin:string,auto:string,totalapagar:string,metodopago:string){
    const datosreserva={
      "dias":dias,
      "fechainicio":fechainicio,
      "fechafin":fechafin,
      "auto":auto,
      "totalapagar":totalapagar,
      "metodopago":metodopago
    }
    return this.http.post('http://localhost:3000/api/reserva', datosreserva);
  }

  actualizarReserva(id: number, dias: string, fechainicio: string, fechafin: string, auto: string, totalapagar: string, metodopago: string) {
    return this.http.put(`http://localhost:3000/api/reserva/${id}`, {
      dias,
      fechainicio,
      fechafin,
      auto,
      totalapagar,
      metodopago
    });
  }
  
  eliminarReserva(id: number) {
    return this.http.delete(`http://localhost:3000/api/reserva/${id}`);
  }



  obtenerReservas(): Observable<any> {
    return this.http.get(`http://localhost:3000/api/reservas`);
  }

  obtenerReservaPorId(id: number): Observable<any> {
    return this.http.get(`http://localhost:3000/api/reserva/${id}`);
  }



}
