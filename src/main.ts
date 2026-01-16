import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

// IMPORTANTE: Esta línea permite que la cámara funcione en la web (PWA Elements)
import { defineCustomElements } from '@ionic/pwa-elements/loader'; 

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// Se llama antes o después del bootstrap para cargar los componentes visuales de la cámara
defineCustomElements(window);

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});