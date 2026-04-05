import { Routes } from '@angular/router';

import { IssueFormComponent } from './components/issue-form/issue-form';
import { IssueListComponent } from './components/issue-list/issue-list';
import { AdminPanelComponent } from './components/admin-panel/admin-panel';

import { Login } from './login/login';
import { Register } from './register/register';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'form', component: IssueFormComponent },
  { path: 'list', component: IssueListComponent },

  { path: 'admin', component: AdminPanelComponent },

  { path: '', redirectTo: 'login', pathMatch: 'full' }
];