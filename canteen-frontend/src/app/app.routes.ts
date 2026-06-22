import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { StudentDashboard } from './pages/student-dashboard/student-dashboard';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';
import { FoodList } from './pages/food-list/food-list';
import { AddFood } from './pages/add-food/add-food';
import { EditFood } from './pages/edit-food/edit-food';
import { Cart } from './pages/cart/cart';
import { StudentOrders } from './pages/student-orders/student-orders';
import { AdminOrders } from './pages/admin-orders/admin-orders';
import { NotFound } from './pages/not-found/not-found';
import { loginGuard } from './guards/login-guard';
import { studentGuard } from './guards/student-guard';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login,
    canActivate: [loginGuard]
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [authGuard, adminGuard]
  },

  {
    path: 'student',
    component: StudentDashboard,
    canActivate: [authGuard,studentGuard]
  },

  {
  path:'foods',
  component:FoodList,
  canActivate:[authGuard]
},

{
  path: 'add-food',
  component: AddFood,
  canActivate: [authGuard, adminGuard]
},

{
  path: 'edit-food/:id',
  component: EditFood,
  canActivate: [authGuard, adminGuard]
},

{
  path:'cart',
  component:Cart,
  canActivate:[authGuard,studentGuard]
},

{
  path:'student-orders',
  component:StudentOrders,
  canActivate:[authGuard,studentGuard]
},

{
  path:'admin-orders',
  component:AdminOrders,
  canActivate:[authGuard,adminGuard]
},

{
  path: '**',
  component: NotFound
}
];
