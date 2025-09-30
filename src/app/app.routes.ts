import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { SignupComponent } from './pages/signup/signup';
import { LandingPageComponent } from './pages/landing-page/landing-page';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { OverviewComponent } from './components/template/overview/overview';
import { MyPlantsComponent } from './components/template/myplants/myplants';
import { NotificationsComponent } from './components/template/notifications/notifications';
import { WateringHistoryComponent } from './components/template/watering-history/watering-history';
import { AddPlantComponent } from './components/template/Addplant/add-plant.components';
import { MarkWateredComponent } from './components/template/markwatered/markwatered';



export const routes: Routes = [
 { path: '', component: LandingPageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
 { path: 'addplant', component: AddPlantComponent },
 { path: 'markwatered', component: MarkWateredComponent},

   {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: '', component: OverviewComponent },
      { path: 'myplants', component: MyPlantsComponent },
      { path: 'notifications', component: NotificationsComponent },
      { path: 'watering-history', component: WateringHistoryComponent },
      { path: 'addplant', component: AddPlantComponent },
    ],
  },
];
