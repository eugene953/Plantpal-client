import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard';
import { OverviewComponent } from '../../components/template/overview/overview';
import { MyPlantsComponent } from '../../components/template/myplants/myplants';
import { NotificationsComponent } from '../../components/template/notifications/notifications';
import { WateringHistoryComponent } from '../../components/template/watering-history/watering-history';


const routes: Routes = [
  {
    path: 'dashboard', component: DashboardComponent,
    children: [
      { path: '', component: OverviewComponent }, // default dashboard page
      { path: 'myplants', component: MyPlantsComponent },
      { path: 'notifications', component: NotificationsComponent },
      { path: 'watering-history', component: WateringHistoryComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
