import { RegistroautoService } from "./../service/registroauto.service"
import { Component, OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { HttpClient } from "@angular/common/http"
import {
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
  IonButtons,
  IonLabel,
  IonItem,
  IonCardSubtitle,
} from "@ionic/angular/standalone"
import {
  IonSearchbar,
  IonContent,
  IonButton,
  IonCard,
  IonCardContent,
} from "@ionic/angular/standalone"

@Component({
  selector: "app-searchauto",
  templateUrl: "./searchauto.page.html",
  styleUrls: ["./searchauto.page.scss"],
  standalone: true,
  imports: [
    IonCardContent,
    IonCard,
    IonButton,
    IonButtons,
    IonContent,
    IonButton,
    IonCardContent,
    IonCard,
    IonHeader,
    IonSearchbar,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class SearchautoPage {
  auto: any = null; // Almacena el auto encontrado
  users: any;
  typeusers_id: any;

  constructor(private registroAutoService: RegistroautoService) {}

  ngOnInit() {
    this.typeusers_id = localStorage.getItem('typeusers_id');
  }

  searchauto(placa: any) {
    this.registroAutoService.search_auto(placa.value).subscribe({
      next: (data: any) => {
        if (data && data.auto) {
          this.auto = data.auto;
        } else {
          this.auto = null;
        }
      },
      error: (error) => {
        console.log(error);
        this.auto = null;
      },
    });
  }

  ionViewWillEnter() {
    this.updateUserLabel();
  }

  updateUserLabel() {
    this.users = localStorage.getItem('username') || 'Usuario no encontrado';
  }
}
