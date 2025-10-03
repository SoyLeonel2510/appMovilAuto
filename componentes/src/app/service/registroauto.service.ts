import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistroautoService {

  constructor(private httpauto:HttpClient) { }

  createauto(modelo: string, marca: string, year: string, placa: string,color:string, image: File) {
    const formData = new FormData();
    formData.append('modelo', modelo);
    formData.append('marca', marca);
    formData.append('year', year);
    formData.append('placa', placa);
    formData.append('color',color);
    formData.append('image', image);

    return this.httpauto.post('http://localhost:3000/api/registerauto', formData);
  }

  getauto():Observable<any>{
    return this.httpauto.get('http://localhost:3000/api/type/auto');
  }

  search_auto(placa: any): Observable<any> {
    const data = { placa: placa };

    // Asegúrate de que los headers estén configurados correctamente
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.httpauto.post<any>('http://localhost:3000/api/search/auto',data,{ headers });

  }
    
  updateauto(id:any,modelo:string,marca:string,year:string,placa:string,color:string,){
      const Auto={
        id:id,
        modelo:modelo,
        marca:marca,  
        year:year,
        placa:placa,
        color:color
      }
      return this.httpauto.put(`http://localhost:3000/api/type/auto/`+id,Auto);
  }

  updateImg(id:any,image:any){
    const formData = new FormData();
    formData.append('file', image); // Debe coincidir con upload.single('file') en el backend
  
    return this.httpauto.put(`http://localhost:3000/api/auto/${id}/image`, formData); 
}

getautoById(id: string): Observable<any> {
  return this.httpauto.get(`http://localhost:3000/api/auto/${id}`);
}

deleteauto(id: string) {
  return this.httpauto.delete(`http://localhost:3000/api/type/auto/${id}`);
}
}
