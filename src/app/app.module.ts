import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductsDashboardComponent } from './components/products-dashboard/products-dashboard.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { HomeDashComponent } from './components/home-dash/home-dash.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ProductsDashboardComponent,
    UserDashboardComponent,
    HomeDashComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule

  

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
