import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';

import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ConsultantItemComponent } from './shared/components/consultant-item/consultant-item.component';

import { LoginComponent } from './pages/login/login.component';
import { ConsultantsListComponent } from './pages/consultants/consultants-list/consultants-list.component';
import { ConsultantFormComponent } from './pages/consultants/consultant-form/consultant-form.component';
import { AboutComponent } from './pages/about/about.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ConsultantItemComponent,
    LoginComponent,
    ConsultantsListComponent,
    ConsultantFormComponent,
    AboutComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
