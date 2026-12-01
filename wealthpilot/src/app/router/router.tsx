import { IS_DEMO } from '@shared/config';
import { DemoWelcome } from '../ui/DemoExperience';
import { lazy, Suspense } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Skeleton } from '@shared/ui';
import { AuthGate } from '../ui/AuthGate';
import { LoginPage } from '@pages/login';
import { SignupPage } from '@pages/signup';
import { RecoverPage } from '@pages/recover';
import { AppShell } from '../ui/AppShell';
const Dashboard = lazy(() => import('@pages/dashboard').then(module => ({ default: module.DashboardPage })));
const Transactions = lazy(() => import('@pages/transactions').then(module => ({ default: module.TransactionsPage })));
const Accounts = lazy(() => import('@pages/accounts').then(module => ({ default: module.AccountsPage })));
const Budgets = lazy(() => import('@pages/budgets').then(module => ({ default: module.BudgetsPage })));
const Loans = lazy(() => import('@pages/loans').then(module => ({ default: module.LoansPage })));
const Goals = lazy(() => import('@pages/goals').then(module => ({ default: module.GoalsPage })));
const Reports = lazy(() => import('@pages/reports').then(module => ({ default: module.ReportsPage })));
const Settings = lazy(() => import('@pages/settings').then(module => ({ default: module.SettingsPage })));
const AskCfo = lazy(() => import('@pages/ask-cfo').then(module => ({ default: module.AskCfoPage })));
export function AppRouter() {
  const hashRouting = import.meta.env.VITE_ROUTER_MODE === 'hash';
  const Router = hashRouting ? HashRouter : BrowserRouter;
  return <Router future={{ v7_startTransition: true }} basename={hashRouting ? undefined : import.meta.env.BASE_URL}><Suspense fallback={<div className="mx-auto max-w-6xl space-y-5 p-8"><Skeleton className="h-12 w-72" /><Skeleton className="h-80" /></div>}><Routes>{IS_DEMO && <Route path="/" element={<DemoWelcome/>}/>}<Route path="login" element={IS_DEMO ? <Navigate to="/" replace/> : <LoginPage />} /><Route path="signup" element={IS_DEMO ? <Navigate to="/" replace/> : <SignupPage />} /><Route path="recover" element={IS_DEMO ? <Navigate to="/" replace/> : <RecoverPage />} /><Route element={<AuthGate />}><Route element={<AppShell />}>{!IS_DEMO && <Route index element={<Navigate to="/dashboard" replace />} />}<Route path="dashboard" element={<Dashboard />} /><Route path="transactions" element={<Transactions />} /><Route path="accounts" element={<Accounts />} /><Route path="budgets" element={<Budgets />} /><Route path="loans" element={<Loans />} /><Route path="goals" element={<Goals />} /><Route path="reports" element={<Reports />} /><Route path="settings" element={<Settings />} /><Route path="ask-cfo" element={<AskCfo />} /><Route path="*" element={<Navigate to="/dashboard" replace />} /></Route></Route></Routes></Suspense></Router>;
}
