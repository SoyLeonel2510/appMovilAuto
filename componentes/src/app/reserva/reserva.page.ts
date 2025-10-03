import { RegistroautoService } from "./../service/registroauto.service"
import { Component, OnInit, ViewChild, ElementRef } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonButton,
  IonList,
  IonInput,
  IonButtons,
} from "@ionic/angular/standalone"
import { FormBuilder, FormGroup, Validators } from "@angular/forms"
import { ReservaService } from "../service/reserva.service"
import { AlertController } from "@ionic/angular"
import { ReactiveFormsModule } from "@angular/forms"
import { ActivatedRoute, Router } from "@angular/router"
import { NavController } from "@ionic/angular"
import { LoadingController } from "@ionic/angular"

@Component({
  selector: "app-reserva",
  templateUrl: "./reserva.page.html",
  styleUrls: ["./reserva.page.scss"],
  standalone: true,
  imports: [
    IonButtons,
    IonInput,
    IonButton,
    ReactiveFormsModule,
    IonLabel,
    IonItem,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class ReservaPage implements OnInit {
  reservaForm!: FormGroup
  editando = false
  reservaId?: number
  reservas: any

  @ViewChild("dias", { static: false }) dias!: ElementRef
  @ViewChild("fechainicio", { static: false }) fechainicio!: ElementRef
  @ViewChild("fechafin", { static: false }) fechafin!: ElementRef
  @ViewChild("auto", { static: false }) auto!: ElementRef
  @ViewChild("totalapagar", { static: false }) totalapagar!: ElementRef
  @ViewChild("metodopago", { static: false }) metodopago!: ElementRef

  constructor(
    private fb: FormBuilder,
    private reservaService: ReservaService,
    private route: ActivatedRoute,
    private registroautoservice: RegistroautoService,
    private loadingcontroller: LoadingController,
    private navCtrl: NavController,
    private alertacontroller: AlertController,
  ) {}

  ngOnInit() {}
  async reserva(
    dias: any,
    fechainicio: any,
    fechafin: any,
    auto: any,
    totalapagar: any,
    metodopago: any,
  ) {
    const loading = await this.loadingcontroller.create({
      message: "Registrando Usuario...",
      spinner: "circles",
    })

    loading.present()

    this.reservaService
      .reserva(
        dias.value,
        fechainicio.value,
        fechafin.value,
        auto.value,
        totalapagar.value,
        metodopago.value,
      )
      .subscribe({
        next: async (datosregistrar: any) => {
          loading.dismiss()
        },
        error: async (e: any) => {
          loading.dismiss()
          const alert = await this.alertacontroller.create({
            header: "Error",
            message: e.error.message,
            buttons: ["OK"],
          })
          await alert.present()
        },
      })
  }

  cargarReservas() {
    this.reservaService.obtenerReservas().subscribe({
      next: (data: any) => {
        this.reservas = data
      },
      error: (error: any) => {
        console.error("Error al obtener las reservas:", error)
      },
    })
  }

  async editarReserva(id: number) {
    const loading = await this.loadingcontroller.create({
      message: "Cargando datos de la reserva...",
      spinner: "circles",
    })

    loading.present()

    this.reservaService.obtenerReservaPorId(id).subscribe({
      next: async (reserva: any) => {
        loading.dismiss()

        this.dias.nativeElement.value = reserva.dias
        this.fechainicio.nativeElement.value = reserva.fechainicio
        this.fechafin.nativeElement.value = reserva.fechafin
        this.auto.nativeElement.value = reserva.auto
        this.totalapagar.nativeElement.value = reserva.totalapagar
        this.metodopago.nativeElement.value = reserva.metodopago
      },
      error: async (e: any) => {
        loading.dismiss()
        const alert = await this.alertacontroller.create({
          header: "Error",
          message: "No se pudo cargar la reserva.",
          buttons: ["OK"],
        })
        await alert.present()
      },
    })
  }

  async eliminarReserva(id: number) {
    const alert = await this.alertacontroller.create({
      header: "Confirmar",
      message: "¿Estás seguro de que deseas eliminar esta reserva?",
      buttons: [
        {
          text: "Cancelar",
          role: "cancel",
        },
        {
          text: "Eliminar",
          handler: async () => {
            const loading = await this.loadingcontroller.create({
              message: "Eliminando reserva...",
              spinner: "circles",
            })

            loading.present()

            this.reservaService.eliminarReserva(id).subscribe({
              next: async () => {
                loading.dismiss()
                const successAlert = await this.alertacontroller.create({
                  header: "Éxito",
                  message: "Reserva eliminada correctamente",
                  buttons: ["OK"],
                })
                await successAlert.present()
                this.cargarReservas() // Recargar la lista después de eliminar
              },
              error: async (e: any) => {
                loading.dismiss()
                const errorAlert = await this.alertacontroller.create({
                  header: "Error",
                  message: e.error.message,
                  buttons: ["OK"],
                })
                await errorAlert.present()
              },
            })
          },
        },
      ],
    })

    await alert.present()
  }
}
