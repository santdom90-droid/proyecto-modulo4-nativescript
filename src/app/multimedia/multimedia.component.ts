import { Component } from '@angular/core';
import { ImageAsset, ImageSource } from '@nativescript/core';
import * as camera from '@nativescript/camera';
import * as SocialShare from 'nativescript-social-share';

@Component({
  selector: 'ns-multimedia',
  templateUrl: './multimedia.component.html',
})
export class MultimediaComponent {
  textoCompartir: string = '¡Probando mi app de NativeScript del Módulo 4!';
  fotoCapturada: ImageSource | null = null;

  // Punto 3: Compartir texto mediante social-share
  compartirTexto(): void {
    SocialShare.shareText(this.textoCompartir, 'Compartir mensaje');
  }

  // Puntos 4 y 5: Tomar foto con el plugin camera y convertir ImageAsset a ImageSource
  tomarFoto(): void {
    camera
      .requestPermissions()
      .then(() => {
        return camera.takePicture({
          width: 300,
          height: 300,
          keepAspectRatio: true,
          saveToGallery: false,
        });
      })
      .then((imageAsset: ImageAsset) => {
        ImageSource.fromAsset(imageAsset).then((source: ImageSource) => {
          this.fotoCapturada = source;
        });
      })
      .catch((err) => {
        console.error('Error al capturar foto:', err);
      });
  }

  // Punto 6: Compartir la foto capturada mediante social-share
  compartirFoto(): void {
    if (this.fotoCapturada) {
      SocialShare.shareImage(this.fotoCapturada, 'Foto tomada desde NativeScript');
    }
  }
}
