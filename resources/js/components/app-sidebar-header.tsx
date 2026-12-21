import { router, usePage } from '@inertiajs/react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { UserMenuContent } from '@/components/user-menu-content';
import { useInitials } from '@/hooks/use-initials';
import { Bell, CheckCheck, ChevronsUpDown } from 'lucide-react';
import type { BreadcrumbItem as BreadcrumbItemType, User } from '@/types';

interface HeaderNotificationItem {
    id: string;
    event_type: string;
    title: string;
    message: string;
    url: string;
    tracking_code?: string | null;
    tone: string;
    read_at?: string | null;
    created_at_human: string;
}

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const { auth } = usePage().props as {
        auth?: {
            user?: User;
            notifications?: HeaderNotificationItem[];
            unread_notifications_count?: number;
        };
    };
    const getInitials = useInitials();
    const notifications = auth?.notifications ?? [];
    const unreadCount = auth?.unread_notifications_count ?? 0;

    const handleNotificationClick = (item: HeaderNotificationItem) => {
        if (!item.read_at) {
            router.post(
                `/notifications/${item.id}/read`,
                {},
                {
                    preserveScroll: true,
                    onSuccess: () => router.visit(item.url),
                },
            );
            return;
        }
        router.visit(item.url);
    };

    const handleMarkAllRead = () => {
        router.post('/notifications/read-all', {}, { preserveScroll: true });
    };

    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-white px-3 pt-[env(safe-area-inset-top,0px)] transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sm:gap-3 sm:px-6 dark:bg-[#101512]">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <SidebarTrigger className="-ml-1 shrink-0 rounded-lg p-1.5 text-foreground transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800" />

                {breadcrumbs && breadcrumbs.length > 0 ? (
                    <div className="max-w-[140px] min-w-0 truncate overflow-hidden sm:max-w-none">
                        <Breadcrumbs breadcrumbs={breadcrumbs} />
                    </div>
                ) : (
                    <div className="flex items-center gap-1.5">
                        <span className="text-sm font-extrabold tracking-tight text-[#171C19] dark:text-white">
                            JAGAIN
                        </span>
                        <span className="hidden rounded-full bg-[#E8F1EB] px-2 py-0.5 text-[10px] font-bold text-[#216B49] sm:inline-block dark:bg-emerald-950/60 dark:text-emerald-400">
                            Kalimantan
                        </span>
                    </div>
                )}
            </div>

            {/* Top Right: Profil dan Notifikasi Saja */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                {/* Notifikasi Bell with Dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button
                            type="button"
                            title="Pemberitahuan Sistem"
                            aria-label="Pemberitahuan Sistem"
                            className="relative flex size-9 cursor-pointer items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-600 shadow-2xs transition-colors hover:bg-neutral-50 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        >
                            <Bell className="size-4" />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white shadow-xs">
                                    {unreadCount > 9 ? '9+' : unreadCount}
                                </span>
                            )}
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl p-0 shadow-xl sm:w-96"
                        align="end"
                    >
                        <div className="flex items-center justify-between gap-2 border-b border-neutral-100 bg-neutral-50 p-3.5 dark:border-neutral-700/80 dark:bg-neutral-800/80">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-neutral-900 dark:text-white">
                                    Pemberitahuan
                                </span>
                                {unreadCount > 0 && (
                                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                                        {unreadCount} baru
                                    </span>
                                )}
                            </div>
                            {unreadCount > 0 && (
                                <button
                                    type="button"
                                    onClick={handleMarkAllRead}
                                    className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#216B49] hover:underline dark:text-emerald-400"
                                >
                                    <CheckCheck className="size-3.5" />
                                    <span>Tandai semua dibaca</span>
                                </button>
                            )}
                        </div>
                        <div className="max-h-80 divide-y divide-neutral-100 overflow-y-auto text-xs dark:divide-neutral-800">
                            {notifications.length === 0 ? (
                                <div className="p-5 text-center text-neutral-500 dark:text-neutral-400">
                                    Belum ada pemberitahuan baru.
                                </div>
                            ) : (
                                notifications.map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() =>
                                            handleNotificationClick(item)
                                        }
                                        className={`block w-full cursor-pointer p-3.5 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/60 ${
                                            !item.read_at
                                                ? 'bg-emerald-50/40 dark:bg-emerald-950/20'
                                                : ''
                                        }`}
                                    >
                                        <div className="flex items-start gap-2.5">
                                            <span
                                                className={`mt-1.5 size-2 shrink-0 rounded-full ${
                                                    item.read_at
                                                        ? 'bg-neutral-300 dark:bg-neutral-700'
                                                        : item.tone ===
                                                            'warning'
                                                          ? 'bg-amber-500'
                                                          : 'bg-emerald-500'
                                                }`}
                                            />
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-start justify-between gap-2">
                                                    <strong className="text-xs leading-snug font-semibold text-neutral-900 dark:text-white">
                                                        {item.title}
                                                    </strong>
                                                    <span className="shrink-0 text-[10px] text-neutral-400">
                                                        {item.created_at_human}
                                                    </span>
                                                </div>
                                                <p className="mt-0.5 text-[11px] leading-snug text-neutral-600 dark:text-neutral-300">
                                                    {item.message}
                                                </p>
                                            </div>
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Profil Pengguna Dropdown */}
                {auth?.user && (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button
                                type="button"
                                className="flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white py-1 pr-2.5 pl-1.5 text-xs font-bold text-neutral-800 shadow-2xs transition-all hover:bg-neutral-50 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
                            >
                                <Avatar className="size-7 rounded-lg">
                                    <AvatarImage
                                        src={auth.user.avatar}
                                        alt={auth.user.name}
                                    />
                                    <AvatarFallback className="rounded-lg bg-[#E8F1EB] text-xs font-bold text-[#216B49] dark:bg-emerald-950 dark:text-emerald-300">
                                        {getInitials(auth.user.name ?? '')}
                                    </AvatarFallback>
                                </Avatar>
                                <span className="hidden max-w-[130px] truncate text-left sm:inline-block">
                                    {auth.user.name}
                                </span>
                                <ChevronsUpDown className="size-3.5 shrink-0 text-neutral-400" />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            className="w-64 min-w-[260px] rounded-xl p-1.5 shadow-xl"
                            align="end"
                        >
                            <UserMenuContent user={auth.user} />
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </div>
        </header>
    );
}
