import { IPerson, IProfile, IUser } from "./../interfaces/profile.interface"
import { Component, OnInit, untracked } from "@angular/core"
import { CommonModule } from "@angular/common"
import { Router } from '@angular/router';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms"
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonAvatar,
  IonBackButton,
  IonButtons,
  IonIcon,
  IonImg, IonTabButton, IonTabBar } from "@ionic/angular/standalone"
import { UsuarioService } from "../service/usuario.service"
import { addIcons } from "ionicons"
import {
  create,
  ellipsisHorizontal,
  ellipsisVertical,
  helpCircle,
  personCircle,
  search,
  star, exit } from "ionicons/icons"
import { PersonService } from "../service/person.service"

@Component({
  selector: "app-persons",
  templateUrl: "./persons.page.html",
  styleUrls: ["./persons.page.scss"],
  standalone: true,
  imports: [IonTabBar, 
    IonTabButton,
    IonImg,
    IonIcon,
    IonButtons,
    IonBackButton,
    IonAvatar,
    IonList,
    IonButton,
    IonInput,
    IonLabel,
    IonItem,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class PersonsPage implements OnInit {
  userId: number
  personId?: number
  imgProfile = "assets/profile.png"

  form: FormGroup = new FormGroup({
    id: new FormControl(""), // id del usuario
    person: new FormGroup({
      id: new FormControl(""), // id persona
      name: new FormControl("", [Validators.required]),
      lastname: new FormControl("", [Validators.required]),
      ci: new FormControl("", [Validators.required]),
      address: new FormControl("", [Validators.required]),
      phone: new FormControl("", [Validators.required]),
      ///photo: new FormControl("", [Validators.required]),
    }),
  })

  constructor(
    private usuarioservice: UsuarioService,
    private personservice: PersonService,
    private router:Router,
  ) {
    this.userId = parseInt(localStorage.getItem("id") || "0")

    addIcons({create,exit,ellipsisHorizontal,ellipsisVertical,helpCircle,personCircle,search,star,});
  }

  ngOnInit() {
    // deshabilitar el formulario
    this.form.disable()

    // obtener datos del usuario
    this.viewProfile()
  }

  habilitarFormulario() {
    this.form.enable()
  }

  viewProfile() {
    // Activar loader
    //this.isLoading = true;

    this.usuarioservice.getOneUser(this.userId).subscribe({
      next: (data: IProfile) => {
        const isPhoto = data.user.person && data.user.person.photo !== null

        if (isPhoto) this.imgProfile = data.user.person.photo

        this.personId = data.user.person.id

        this.form.patchValue({ ...data.user })
      },
      error: (error: any) => {
        console.error("Error al obtener el perfil:", error)
      },
      complete: () => {
        // Desactivar loader
        //this.isLoading = false;
      },
    })
  }

  actualizarPerfil() {
    //1. validación antes de enviar al API
    if (this.form.invalid) {
      return
    }
    //2. enviar datos al API

    // falta loader
    this.personservice.updatePerson(this.form.value).subscribe({
      next: (data: any) => {
        //1. mostrar el mesaje actualizado
        //2. deshabiliar el formulario
        this.form.disable()
      },
      error: (error: any) => {},
    })
  }

  async obtenerImagen(event: Event) {
    const input = event.target as HTMLInputElement

    if (input.files && input.files.length > 0) {
      const file = input.files[0]
      this.personservice
        .actualizarimagenPerfil(file, this.personId!)
        .subscribe(({ imagenUrl }) => {
          this.imgProfile = imagenUrl
        })
    }
  }

  Cerrar(){
    localStorage.clear();
    this.router.navigate(['/welcome']);
  }
}
