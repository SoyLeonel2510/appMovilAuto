import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonInputPasswordToggle,IonButton,IonContent, IonHeader, IonTitle, IonToolbar, IonInput, IonButtons, IonBackButton, IonImg, IonIcon, IonCol } from '@ionic/angular/standalone';
import { UsuarioService } from '../service/usuario.service';
import { Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonInputPasswordToggle,IonButton,IonBackButton, IonButtons, IonInput, IonContent,IonIcon, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class LoginPage implements OnInit {

  constructor(private userservice:UsuarioService, private router:Router, 
    private loadingcontroller:LoadingController, private alertacontroller:AlertController) { }

  ngOnInit() {
  }
  async login(email:any,password:any ){

    const loading = await this.loadingcontroller.create({
      message:'Iniciando sesión...',
      spinner:'circles',
    });

    loading.present();
    this.userservice.login(email.value,password.value).subscribe({
      next:async(datos:any)=>{
        localStorage.setItem('token',datos.token);
        localStorage.setItem('id',datos.dataUser.id);
        localStorage.setItem('username',datos.dataUser.nombre);
        localStorage.setItem('typeusers_id',datos.dataUser.typeusers_id);
        loading.dismiss();
        this.router.navigateByUrl('principal');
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
      
    });
  }
  async loginWithGoogle() {
    console.log('Iniciando sesión con Google...');
  
    try {
      // Llamar a la función definida en index.html
      const loginFunction = (window as any).loginWithGoogle;
      
      if (typeof loginFunction === 'function') {
        await loginFunction();
        console.log('Sesión iniciada con éxito');
        this.showAlert('Éxito', 'Inicio de sesión exitoso');
        this.router.navigateByUrl('principal');
      } else {
        console.error('La función loginWithGoogle no está definida en window.');
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      this.showAlert('Error', 'Inicio de sesión fallido');
    }
  }

  async loginWithFacebook() {
    console.log('Iniciando sesión con Facebook...');
  
    try {
      const loginFunction = (window as any).loginWithFacebook;
  
      if (typeof loginFunction === 'function') {
        await loginFunction();
        console.log('Sesión iniciada con éxito');
        this.showAlert('Éxito', 'Inicio de sesión exitoso');
        this.router.navigateByUrl('principal');
      } else {
        console.error('La función loginWithFacebook no está definida en window.');
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      this.showAlert('Error', 'Inicio de sesión fallido');
    }
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertacontroller.create({
      header,
      message,
      buttons: ['OK'],
    });
    await alert.present();
  }

  
  
}
