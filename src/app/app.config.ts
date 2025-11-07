import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { NbThemeModule ,NbDialogModule  } from '@nebular/theme';
import { importProvidersFrom } from '@angular/core';
import { SharedModule } from './shared/shared.module';
import { provideAnimations } from '@angular/platform-browser/animations';


export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes),
     importProvidersFrom(
      NbThemeModule.forRoot({ name: 'default' }), 
      SharedModule,
      NbDialogModule.forRoot()
    ),
    provideAnimations(),       
  ]
};
