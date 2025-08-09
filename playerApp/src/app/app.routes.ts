import { Routes } from '@angular/router';
import { PlayerList } from './components/player-list/player-list';
import { PlayerForm } from './components/player-form/player-form';
import { Home } from './components/home/home';
import { TrainerList } from './components/trainer-list/trainer-list';
import { TrainerDetalis } from './components/trainer-detalis/trainer-detalis';
import { TrainerForm } from './components/trainer-form/trainer-form';
import { ManagerList } from './components/manager-list/manager-list';
import { ManagerDetails } from './components/manager-details/manager-details';
import { ManagerForm } from './components/manager-form/manager-form';

export const routes: Routes = [
    { path: '', component: Home, pathMatch: 'full' },
    { path:'players',component:PlayerList},
    { path:'player/add',component:PlayerForm},
    { path:'player/edit/:id',component:PlayerForm},

    { path: 'trainers', component: TrainerList },
    { path: 'details/:id', component: TrainerDetalis },
    { path: 'create', component: TrainerForm },
    { path: 'edit/:id', component: TrainerForm },

    {path:'managers',component:ManagerList},
    {path:'manager/details/:id',component:ManagerDetails},
    {path:'manager/create',component:ManagerForm},
    {path:'manager/edit/:id',component:ManagerForm},


    {path:'**',redirectTo:''}
];
