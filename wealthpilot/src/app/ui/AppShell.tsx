import { DemoExperience } from './DemoExperience';
import { IS_DEMO } from '@shared/config';
import { ManageFinances } from '@features/manage-finances';
import { Suspense, useEffect, useRef } from 'react';
import { Skeleton } from '@shared/ui';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar, MobileNavigation } from '@widgets/sidebar';
import { Topbar } from '@widgets/topbar';
import { NotificationsPanel } from '@widgets/notifications-panel';
export function AppShell() { const location = useLocation(); const mainRef = useRef<HTMLElement>(null); useEffect(() => { document.title = 'WealthPilot · ' + (location.pathname.split('/').filter(Boolean).pop() ?? 'Overview').replaceAll('-', ' '); window.scrollTo(0, 0); mainRef.current?.focus({ preventScroll: true }); }, [location.pathname]); return <div className="app-shell"><a href="#main-content" onClick={event => { event.preventDefault(); mainRef.current?.focus(); mainRef.current?.scrollIntoView(); }} className="skip-link">Skip to content</a><Sidebar /><div className="app-workspace"><Topbar notifications={<NotificationsPanel />} />{IS_DEMO && <DemoExperience/>}<main id="main-content" ref={mainRef} tabIndex={-1} className="main-content">{!IS_DEMO && <ManageFinances />}<Suspense fallback={<div role="status" aria-label="Loading page" className="space-y-5"><Skeleton className="h-12 w-72"/><Skeleton className="h-80"/></div>}><Outlet /></Suspense></main><footer className="workspace-footer"><span>© {new Date().getFullYear()} Futropic Labs · WealthPilot</span><span>{IS_DEMO ? 'WealthPilot · Demo · INR / IST' : 'WealthPilot · INR / IST'}</span></footer></div><MobileNavigation /></div>; }
