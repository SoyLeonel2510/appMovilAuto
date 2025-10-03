import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RegistrarService {

  constructor(private httpr:HttpClient) { }
  registrar(nombre:string,apellido:string,email:string,password:string,typeusers_id:string){
    const datosregistro={
      "nombre":nombre,
      "apellido":apellido,
      "email":email,
      "password":password,
      "typeusers_id":typeusers_id
    }
    return this.httpr.post('http://localhost:3000/api/register', datosregistro);
  }
}
