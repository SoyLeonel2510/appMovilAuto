import { RegistroautoService } from './../service/registroauto.service';
import { RegistrarService } from './../service/registrar.service';
import { Component, OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonButtons,
  IonSearchbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,IonThumbnail,
  IonIcon,
  IonTabBar,
  IonTabButton,
  IonLabel,
  IonList,
  IonItem,
} from "@ionic/angular/standalone"
import { Router, RouterLink } from "@angular/router"

@Component({
  selector: "app-principal",
  templateUrl: "./principal.page.html",
  styleUrls: ["./principal.page.scss"],
  standalone: true,
  imports: [
    IonLabel,
    IonCardContent,
    IonCard,
    RouterLink,
    IonButtons,
    RouterLink,
    IonButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class PrincipalPage implements OnInit {
  autos: any[] = [];
  typeusers_id : any;
  user: any

  constructor(
    private registroAutoService: RegistroautoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.typeusers_id = localStorage.getItem("typeusers_id")
    this.cargarAutos();
    
    this.loadautos();
  }

  
  cargarAutos() {
    this.registroAutoService.getauto().subscribe(
      (data) => {
        this.autos = data;
      },
      (error) => {
        console.error('Error al cargar autos:', error);
      }
    );
  }

  loadautos() {
    this.registroAutoService.getauto().subscribe(
      (data) => {
        console.log("Datos de los autos obtenidos:", data)
        this.autos = data.auto
      },
      (error) => {
        console.error("Error al cargar los autos", error)
      },
    )
  }

  deleteauto(id: string) {
    if (confirm("¿Estás seguro de que quieres eliminar este auto?")) {
      this.registroAutoService.deleteauto(id).subscribe({
        next: (res) => {
          console.log("auto eliminado:", res)
          this.loadautos() // Recargar la lista de buses actualizada
        },
        error: (err) => {
          console.error("Error al eliminar el bus:", err)
        },
      })
    }
  }

  Cerrar() {
    localStorage.clear()
    this.router.navigate(["/welcome"])
  }

  Perfil() {
    this.router.navigate(["/person"])
  }

  editarAuto(id: string) {
    this.router.navigate(['/prueba', id]);
  }
  
  
  /*Auto: any
  user: any
  typeusers_id: any

  autos: any[] = []
  constructor(
    private router: Router,
    private registreauto: RegistroautoService,
  ) {}

  ngOnInit() {
    this.updateUserLabel()
    this.typeusers_id = localStorage.getItem("typeusers_id")
    this.loadautos()
  }

  loadautos() {
    this.registreauto.getauto().subscribe(
      (data) => {
        console.log("Datos de los autos obtenidos:", data)
        this.autos = data.auto
      },
      (error) => {
        console.error("Error al cargar los autos", error)
      },
    )
  }

  ionViewWillEnter() {
    this.updateUserLabel()
  }

  updateUserLabel() {
    this.user = localStorage.getItem("username") || "Usuario no encontrado"
  }

  editauto(auto: any) {
    if (!auto) {
      console.error("Error: ID del auto es undefined o no existe en los datos")
      return
    }
    debugger
    localStorage.setItem("auto", JSON.stringify(auto))
    localStorage.setItem("ida", auto.id)
    this.router.navigateByUrl("/editauto")
    //this.router.navigate(["/editauto"])
  }

  deleteauto(id: string) {
    if (confirm("¿Estás seguro de que quieres eliminar este auto?")) {
      this.registreauto.deleteauto(id).subscribe({
        next: (res) => {
          console.log("auto eliminado:", res)
          this.loadautos() // Recargar la lista de buses actualizada
        },
        error: (err) => {
          console.error("Error al eliminar el bus:", err)
        },
      })
    }
  }

  searchauto(auto: any) {
    this.registreauto.search_auto(auto.value).subscribe({
      next: (data: any) => {
        this.Auto = data.Auto
      },
      error: (error) => {
        console.log(error)
      },
    })
  }

  Cerrar() {
    localStorage.clear()
    this.router.navigate(["/welcome"])
  }*/
}
