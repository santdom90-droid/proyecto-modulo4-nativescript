import { Component, OnInit } from '@angular/core';
import * as firebase from '@nativescript/firebase';
import { Toasty } from '@triniwiz/nativescript-toasts';

@Component({
  selector: 'ns-app',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  firebaseToken: string = 'Obteniendo token...';

  ngOnInit(): void {
    firebase
      .init({
        showNotificationsWhenInForeground: true,
        // Punto 1: Obtener e imprimir el token asignado de Firebase
        onPushTokenReceivedCallback: (token: string) => {
          this.firebaseToken = token;
          console.log('Token de Firebase asignado:', token);
        },
        // Punto 2: Mostrar un Toast con las notificaciones entrantes
        onMessageReceivedCallback: (message: firebase.Message) => {
          const titulo = message.title || 'Nueva notificación';
          const cuerpo = message.body || 'Mensaje recibido desde Firebase';
          new Toasty({ text: `${titulo}: ${cuerpo}` }).show();
        },
      })
      .then(() => {
        console.log('Firebase inicializado correctamente');
      })
      .catch((error) => {
        console.error('Error al inicializar Firebase:', error);
      });
  }
}
