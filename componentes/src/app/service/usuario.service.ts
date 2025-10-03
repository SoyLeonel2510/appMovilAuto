import { Injectable } from "@angular/core"
import { HttpClient, HttpHeaders } from "@angular/common/http"
import { Observable } from "rxjs"
import { IProfile } from "../interfaces/profile.interface"
import { map } from "rxjs"

const apiUrl = "http://localhost:3000"

@Injectable({
  providedIn: "root",
})
export class UsuarioService {
  constructor(private http: HttpClient) {}
  login(email: string, password: string) {
    const datos = {
      email: email,
      password: password,
    }
    return this.http.post("http://localhost:3000/api/login", datos)
  }

  getOneUser(userId: number): Observable<IProfile> {
    const header = new HttpHeaders().set(
      "Authorization",
      `Bearer ${localStorage.getItem("token")}`,
    )

    return this.http.get<IProfile>("http://localhost:3000/api/user/" + userId, {
      headers: header,
    })

    // .pipe(
    //   map(({ user }) => {

    //     return {
    //       user: {
    //         ...user,
    //         person: {
    //           ...user.person,
    //           photo: `${apiUrl}/imagenes/${user.person.photo}`,
    //         },
    //       },
    //     }
    //   }),
    // )
  }
}
