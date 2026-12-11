import { Component } from '@angular/core';
import { registerElement } from '@nativescript/angular';
import { MapView, Marker, Position } from 'nativescript-google-maps-sdk';

// Punto 7: Registrar el elemento MapView de Google Maps SDK
registerElement('MapView', () => MapView);

@Component({
  selector: 'ns-mapa',
  templateUrl: './mapa.component.html',
})
export class MapaComponent {
  latitud: number = 19.4326;
  longitud: number = -99.1332;
  zoom: number = 14;

  // Punto 8: Agregar un Marker cuando el mapa esté listo
  onMapReady(event: any): void {
    const mapView: MapView = event.object;
    const marker = new Marker();
    marker.position = Position.positionFromLatLng(this.latitud, this.longitud);
    marker.title = 'Ubicación Destacada';
    marker.snippet = 'Marcador personalizado con Google Maps SDK';
    marker.userData = { index: 1 };
    mapView.addMarker(marker);
  }
}
