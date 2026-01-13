import { Component, NgModule } from "@angular/core";
import { HomeDashComponent } from "./components/home-dash/home-dash.component";
import { RouterModule, Routes } from "@angular/router";
import { UserDashboardComponent } from "./components/user-dashboard/user-dashboard.component";
import { ProductsDashboardComponent } from "./components/products-dashboard/products-dashboard.component";




const routes : Routes =[

  
    { path: 'home',
    component : HomeDashComponent
    },
    {path : 'user',
    component:UserDashboardComponent
    },
    {path:"UserDashboardComponent",redirectTo:"user",pathMatch:"full",
    
    },
    {path : 'produt',
    component:ProductsDashboardComponent
    },
    {path:'**',redirectTo:"UserDashboardComponent"}
    

]
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {}

