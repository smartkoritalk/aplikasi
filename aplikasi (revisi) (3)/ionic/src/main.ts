import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';
import { musicalNotesOutline,shieldCheckmarkOutline,mailOutline,lockClosedOutline,sparklesOutline,personOutline,bookOutline} from 'ionicons/icons';
import { addIcons } from 'ionicons';


bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(), provideHttpClient(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});

addIcons({
  'musical-notes-outline': musicalNotesOutline,
  'mail-outline': mailOutline,
  'lock-closed-outline': lockClosedOutline,
  'sparkles-outline': sparklesOutline,
  'person-outline': personOutline,
  'book-outline': bookOutline,
  'shield-checkmark-outline': shieldCheckmarkOutline,
});
