import { Link, usePage } from '@inertiajs/react';
import {
    LayoutGrid,
    Flame,
    Building2,
    History,
    Map,
    ClipboardList,
    FileText,
    PlusCircle,
    Shield,
    ShieldCheck,
    Tags,
    LayoutDashboard,
    Bot,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';
import type { User } from '@/types/auth';

export function AppSidebar() {
    const { auth } = usePage().props as { auth?: { user?: User } };
    const user = auth?.user;
    const isAdmin = user?.role === 'ADMIN' || user?.is_admin;
    const isAgency = user?.role === 'AGENCY' || user?.is_agency;

    const navItems: NavItem[] = [];

    if (isAdmin) {
        navItems.push(
            {
                title: 'Pusat Kendali',
                href: '/admin/dashboard',
                icon: LayoutDashboard,
            },
            { title: 'Antrean & Laporan', href: '/admin/reports', icon: Flame },
            {
                title: 'Kinerja & Analisis AI',
                href: '/admin/ai-intelligence',
                icon: Bot,
            },
            {
                title: 'Instansi & OPD',
                href: '/admin/agencies',
                icon: Building2,
            },
            {
                title: 'Kategori Karhutla',
                href: '/admin/categories',
                icon: Tags,
            },
            {
                title: 'Riwayat Aktivitas',
                href: '/admin/audit-logs',
                icon: History,
            },
            { title: 'Peta Karhutla', href: '/admin/map', icon: Map },
        );
    } else if (isAgency) {
        navItems.push(
            {
                title: 'Beranda OPD',
                href: '/opd/dashboard',
                icon: LayoutGrid,
            },
            {
                title: 'Tugas Lapangan',
                href: '/opd/tugas',
                icon: ClipboardList,
            },
            { title: 'Peta Karhutla', href: '/opd/map', icon: Map },
        );
    } else {
        navItems.push(
            {
                title: 'Beranda Warga',
                href: '/dashboard',
                icon: LayoutGrid,
            },
            { title: 'Laporan Saya', href: '/laporan-saya', icon: FileText },
            { title: 'Buat Laporan Baru', href: '/lapor', icon: PlusCircle },
            { title: 'Peta Karhutla', href: '/peta', icon: Map },
            {
                title: 'Panduan Keselamatan',
                href: '/panduan-keselamatan',
                icon: Shield,
            },
        );
    }

    const footerNavItems: NavItem[] = [
        {
            title: 'Panduan Keselamatan',
            href: '/panduan-keselamatan',
            icon: FileText,
        },
        { title: 'Peta Publik', href: '/peta', icon: Map },
        { title: 'Transparansi', href: '/tentang-kami', icon: ShieldCheck },
    ];

    const homeUrl = isAdmin
        ? '/admin/dashboard'
        : isAgency
          ? '/opd/dashboard'
          : '/dashboard';

    const { isMobile, setOpenMobile } = useSidebar();

    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="border-r border-sidebar-border bg-sidebar text-sidebar-foreground"
        >
            <SidebarHeader className="space-y-2 border-b border-sidebar-border bg-sidebar pb-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        >
                            <Link
                                href={homeUrl}
                                prefetch
                                onClick={() => {
                                    if (isMobile) {
                                        setOpenMobile(false);
                                    }
                                }}
                            >
                                <AppLogo showTagline={false} />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="bg-sidebar px-2 py-3">
                <NavMain items={navItems} />
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border bg-sidebar pt-2">
                <NavFooter items={footerNavItems} className="mt-auto" />
            </SidebarFooter>
        </Sidebar>
    );
}
