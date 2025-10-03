import { LoadingController } from "@ionic/angular"
import { Component, OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormBuilder} from '@angular/forms';
import {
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
  IonBackButton,
  IonButtons,
} from "@ionic/angular/standalone"
import { RegistroautoService } from "../service/registroauto.service"
import { Router} from '@angular/router';

@Component({
  selector: "app-registroauto",
  templateUrl: "./registroauto.page.html",
  styleUrls: ["./registroauto.page.scss"],
  standalone: true,
  imports: [
    IonInput,
    IonLabel,
    IonButton,
    IonItem,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButtons,
    ReactiveFormsModule, 
    IonBackButton,
  ],
})
export class RegistroautoPage {
  autoForm:FormGroup;
  username:any;
  selectedImage: File | null = null;

  constructor(
    private registroautoservice: RegistroautoService,
    private router: Router,
    private fb:FormBuilder) {
      this.autoForm=this.fb.group({
        modelo:['', Validators.required],
        marca:['', Validators.required],
        year: ['', [Validators.required, Validators.min(1900)]],
        placa: ['', Validators.required],
        color:['' ,Validators.required]
      });
  }

onFileSelected(event: any) {
  const file = event.target.files[0];
  if (file) {
    this.selectedImage = file;
  }
}

  onSubmit() {
    this.updateUserLabel();
    if (this.autoForm.valid && this.selectedImage) {
      const { modelo, marca, year, placa, color} = this.autoForm.value;
  
      this.registroautoservice.createauto(modelo, marca,year,placa,color, this.selectedImage).subscribe(
        (response) => {
          alert('Auto registrado exitosamente');
          this.router.navigate(['/principal']).then(() => {
            // Refresca la página después de la navegación
            window.location.reload() });;
        },
        (error) => {
          console.error('Error al registrar:', error);
          alert('Error al registrar el auto');
        }
      );
    } else {
      alert('Por favor, completa todos los campos y selecciona una imagen');
    }
  }

  
 ionViewWillEnter() {
    this.updateUserLabel();
  }
 updateUserLabel() {
    this.username = localStorage.getItem('username') || 'Usuario no encontrado';
  }
}
