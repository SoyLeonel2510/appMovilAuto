import { RegistroautoService } from "./../service/registroauto.service"
import { Component, OnInit, ViewChild, ElementRef } from "@angular/core"
import { CommonModule } from "@angular/common"

import {IonHeader,IonTitle,IonToolbar,IonItem,IonLabel,IonButtons,IonButton,} from "@ionic/angular/standalone"
import { Router } from '@angular/router';


import { FormsModule } from "@angular/forms"

import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';


@Component({
  selector: "app-editauto",
  templateUrl: "./editauto.page.html",
  styleUrls: ["./editauto.page.scss"],
  standalone: true,
  imports: [
    IonButton,
        IonLabel,
    
    IonItem,
    IonHeader,
    IonTitle,
    IonToolbar,
    
    FormsModule,
    IonButtons,],
})
export class EditautoPage implements OnInit {
 

  @ViewChild("fileInput", { static: false }) fileInput!: ElementRef
  triggerFileInput() {
    this.fileInput.nativeElement.click()
  }
  
    auto= {
      modelo:'',
      marca: '',
      year: '',
      placa: '',
      color: '',
      image: ''
  };
  
  ida:any;
  modelo:any;
  constructor(
    private registroauto: RegistroautoService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.viewauto();
  }

  viewauto() {
    
    this.auto = JSON.parse(localStorage.getItem("auto") || "[]");
    if (!this.auto) {
      console.error("No se encontró un ID del auto en localStorage")
      return;
    }
    debugger
    console.log("Cargando datos del auto con ID:", this.auto) // Debugging
  }

  updateAuto() {
    const ida = localStorage.getItem("ida");
    const { modelo, marca, year, placa, color } = this.auto;
    debugger
  
    this.registroauto.updateauto(
      ida, 
      modelo, 
      marca, 
      year, 
      placa, 
      color
    ).subscribe({
        next: (res) => {
        debugger
          console.log("Auto actualizado", res);
          this.router.navigate(["/principal"]).then(() => {
            window.location.reload();
          });
        },
        error: (err) => {
          debugger
          console.error("Error al actualizar el auto", err);
        }
      });
  }

  updateImg(event: any) {
    const file = event.target.files[0]

    if (!this.ida) {
      console.error("ID del auto no definido")
      return
    }

    this.registroauto.updateImg(this.ida, file).subscribe({
      next: (res) => {
        console.log("Imagen actualizada", res)
        this.viewauto() // Actualizar la vista para reflejar el cambio de imagen
      },
      error: (err) => {
        console.error("Error al actualizar imagen", err)
      },
    })
  }
}
