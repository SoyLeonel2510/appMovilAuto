import { Injectable } from "@angular/core"
import { HttpClient, HttpHeaders } from "@angular/common/http"
import { IUser } from "../interfaces/profile.interface"
import { Observable, map } from "rxjs"

const apiUrl = "http://localhost:3000/api"

@Injectable({
  providedIn: "root",
})
export class PersonService {
  constructor(private http: HttpClient) {}

  actualizarimagenPerfil(
    file: File,
    userId: number,
  ): Observable<{
    imagenUrl: string
  }> {
    const formData = new FormData()
    formData.append("file", file)

    return this.http
      .put<{ urlImagen: string }>(`${apiUrl}/update/image/${userId}`, formData)

      .pipe(
        map((res) => ({
          imagenUrl: res.urlImagen,
        })),
      )
  }

  updatePerson(payload: IUser) {
    const header = new HttpHeaders().set(
      "Authorization",
      `Bearer ${localStorage.getItem("token")}`,
    )

    const data: IUser = {
      id: payload.id,
      email: payload.email,
      person: {
        id: payload.person.id,
        name: payload.person.name,
        lastname: payload.person.lastname,
        ci: payload.person.ci,
        address: payload.person.address,
        phone: payload.person.phone,
        photo: "",
      },
    }

    return this.http.put<any>(
      "http://localhost:3000/api/person/" + payload.id,
      data,
      {
        headers: header,
      },
    )
  }
}
