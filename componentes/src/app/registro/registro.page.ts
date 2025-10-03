import { LoadingController } from '@ionic/angular';
import { RegistrarService } from './../service/registrar.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [IonBackButton, IonButtons, IonButton, IonInput, IonLabel, IonItem, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class RegistroPage implements OnInit {

  constructor(private registrarservice:RegistrarService,private loadingcontroller:LoadingController,
    private alertacontroller:AlertController,private router:Router) { }

  ngOnInit() {
  }
  async registrar(nombre:any,apellido:any,email:any,password:any,typeusers_id:any){

   const loading = await this.loadingcontroller.create({
      message:'Registrando Usuario...',
      spinner:'circles',
    });

    loading.present(); 

  this.registrarservice.registrar(nombre.value,apellido.value,email.value,password.value,typeusers_id.value).subscribe({
    next:async(datosregistrar:any)=>{
      loading.dismiss();
      this.router.navigateByUrl('welcome');
    },
    error:async(e:any)=>{
        
      loading.dismiss();
      const alert = await this.alertacontroller.create({
        header:'Error',
        message: e.error.message,
        buttons:['OK'],
      });
      await alert.present();
    },
  })
  }
}
