// shared.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Nebular Modules
import {
  NbThemeModule,
  NbLayoutModule,
  NbSidebarModule,
  NbButtonModule,
  NbCardModule,
  NbMenuModule,
  NbToastrModule,
  NbUserModule,
  NbListModule,
  NbDialogModule,
 
} from '@nebular/theme';
import { NbEvaIconsModule } from '@nebular/eva-icons';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NbThemeModule,
    NbLayoutModule,
    NbSidebarModule.forRoot(),
    NbButtonModule,
    NbCardModule,
    NbUserModule,
    NbListModule,
    NbDialogModule,
    NbMenuModule.forRoot(),
    NbToastrModule.forRoot(),
    NbEvaIconsModule,
    
  ],
  exports: [
    CommonModule,
    NbLayoutModule,
    NbSidebarModule,
    NbButtonModule,
    NbCardModule,
    NbMenuModule,
    NbToastrModule,
    NbUserModule,
    NbListModule,
    NbDialogModule,
    NbEvaIconsModule,
  ],
})
export class SharedModule {}
