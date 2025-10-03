import { Component, OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonInput,
  IonItem,
  IonLabel,
  IonButton, IonButtons } from "@ionic/angular/standalone"
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators,ReactiveFormsModule } from '@angular/forms';
import { RegistroautoService } from '../service/registroauto.service';

@Component({
  selector: "app-prueba",
  templateUrl: "./prueba.page.html",
  styleUrls: ["./prueba.page.scss"],
  standalone: true,
  imports: [IonButtons, 
    IonButton,
    IonLabel,
    IonItem,
    IonInput,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class PruebaPage implements OnInit {
  editAutoForm: FormGroup;
  selectedImage: File | null = null;
  autoId: string;

  constructor(
    private router:Router,
    private registroautoservice: RegistroautoService,
    private fb: FormBuilder,
    private route: ActivatedRoute
  ) {
    this.autoId = this.route.snapshot.paramMap.get('id') || '';
    this.editAutoForm = this.fb.group({
      modelo: ['', Validators.required],
      marca: ['', Validators.required],
      year: ['', [Validators.required, Validators.min(1900)]],
      placa: ['', Validators.required],
      color: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.cargarAuto();
  }

  cargarAuto() {
    this.registroautoservice.getautoById(this.autoId).subscribe(
      (auto) => {
        this.editAutoForm.patchValue({
          modelo: auto.modelo,
          marca: auto.marca,
          year: auto.year,
          placa: auto.placa,
          color: auto.color
        });
      },
      (error) => {
        console.error('Error al obtener auto:', error);
        alert('No se pudo cargar la información del auto.');
      }
    );
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedImage = file;
    }
  }

  onSubmit() {
    if (this.editAutoForm.valid) {
      const { modelo, marca, year, placa, color } = this.editAutoForm.value;

      this.registroautoservice.updateauto(this.autoId, modelo, marca, year, placa, color).subscribe(
        () => {
          if (this.selectedImage) {
            this.registroautoservice.updateImg(this.autoId, this.selectedImage).subscribe(
              () => {
                alert('Auto actualizado con imagen.');
                this.router.navigate(['/principal']);
              },
              (error) => {
                console.error('Error al actualizar imagen:', error);
                alert('Error al actualizar la imagen del auto.');
              }
            );
          } else {
            alert('Auto actualizado correctamente.');
            this.router.navigate(['/principal']);
          }
        },
        (error) => {
          console.error('Error al actualizar:', error);
          alert('Error al actualizar el auto.');
        }
      );
    }
  }
}
