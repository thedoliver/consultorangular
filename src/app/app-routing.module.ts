import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ConsultantsListComponent } from './pages/consultants/consultants-list/consultants-list.component';
import { ConsultantFormComponent } from './pages/consultants/consultant-form/consultant-form.component';
import { AboutComponent } from './pages/about/about.component';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'consultores', component: ConsultantsListComponent, canActivate: [AuthGuard] },
  { path: 'consultores/new', component: ConsultantFormComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'consultores/:id/edit', component: ConsultantFormComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'sobre', component: AboutComponent, canActivate: [AuthGuard] },
  { path: '', pathMatch: 'full', redirectTo: 'consultores' },
  { path: '**', redirectTo: 'consultores' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
