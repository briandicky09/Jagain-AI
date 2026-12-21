import { useState, useEffect, useRef } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Menu,
    X,
    LayoutDashboard,
    LogOut,
    User as UserIcon,
    Flame,
    Building2,
    ChevronDown,
    FileText,
    Tags,
    History,
    PlusCircle,
    LogIn,
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { User } from '@/types/auth';

export default function Navbar() {
    const { auth, url } = usePage().props as {
        auth?: { user?: User };
        url?: string;
    };
    const user = auth?.user;
    const currentPath =
        typeof window !== 'undefined' ? window.location.pathname : url || '/';
    const isHomePage = currentPath === '/' || currentPath === '';
    const headerRef = useRef<HTMLElement>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY >= 100);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close on Escape key & close on Click Outside
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setMobileMenuOpen(false);
            }
        };

        const handleClickOutside = (e: MouseEvent) => {
            if (
                headerRef.current &&
                !headerRef.current.contains(e.target as Node)
            ) {
                setMobileMenuOpen(false);
            }
        };

        if (mobileMenuOpen) {
            window.addEventListener('keydown', handleKeyDown);
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [mobileMenuOpen]);

    // Close mobile menu when navigating with Inertia
    useEffect(() => {
        const unregister = router.on('navigate', () => {
            setMobileMenuOpen(false);
        });
        return () => unregister();
    }, []);

    const navItems = [
        { id: 'beranda', label: 'Beranda' },
        { id: 'peta-sebaran', label: 'Peta Sebaran' },
        { id: 'panduan-keselamatan', label: 'Panduan Keselamatan' },
        { id: 'transparansi', label: 'Transparansi' },
    ];

    const [activeSection, setActiveSection] = useState('beranda');

    // ScrollSpy to highlight the active navigation pill when scrolling on homepage
    useEffect(() => {
        if (!isHomePage) return;

        const sectionIds = [
            'beranda',
            'peta-sebaran',
            'panduan-keselamatan',
            'transparansi',
        ];

        const handleScrollSpy = () => {
            const scrollPosition = window.scrollY + 140;

            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const section = document.getElementById(sectionIds[i]);
                if (section) {
                    const top = section.offsetTop;
                    if (scrollPosition >= top) {
                        setActiveSection(sectionIds[i]);
                        return;
                    }
                }
            }
            setActiveSection('beranda');
        };

        handleScrollSpy();
        window.addEventListener('scroll', handleScrollSpy, { passive: true });
        return () => window.removeEventListener('scroll', handleScrollSpy);
    }, [isHomePage]);

    // Handle initial hash scrolling if page is loaded with e.g. /#peta-sebaran
    useEffect(() => {
        if (typeof window !== 'undefined' && window.location.hash) {
            const hashId = window.location.hash.replace('#', '');
            const target = document.getElementById(hashId);
            if (target) {
                const timer = setTimeout(() => {
                    const navHeight = 72;
                    const top =
                        target.getBoundingClientRect().top +
                        window.pageYOffset -
                        navHeight;
                    window.scrollTo({ top, behavior: 'smooth' });
                    setActiveSection(hashId);
                }, 150);
                return () => clearTimeout(timer);
            }
        }
    }, []);

    const handleNavClick = (e: React.MouseEvent, sectionId: string) => {
        if (isHomePage) {
            e.preventDefault();
            const target = document.getElementById(sectionId);
            if (target) {
                const navHeight = scrolled ? 60 : 72;
                const top =
                    sectionId === 'beranda'
                        ? 0
                        : target.getBoundingClientRect().top +
                          window.pageYOffset -
                          navHeight;
                window.scrollTo({
                    top,
                    behavior: 'smooth',
                });
                setActiveSection(sectionId);
                window.history.pushState(
                    null,
                    '',
                    sectionId === 'beranda'
                        ? window.location.pathname
                        : `#${sectionId}`,
                );
            } else if (sectionId === 'beranda') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setActiveSection('beranda');
                window.history.pushState(null, '', window.location.pathname);
            }
        } else {
            e.preventDefault();
            router.visit(sectionId === 'beranda' ? '/' : `/#${sectionId}`);
        }
    };

    return (
        <header
            ref={headerRef}
            className={`fixed top-0 right-0 left-0 z-50 w-full transition-all duration-300 ease-out ${
                scrolled
                    ? 'border-b border-neutral-200/80 bg-white/85 shadow-[0_4px_24px_rgba(0,0,0,0.04)] backdrop-blur-2xl'
                    : 'border-b border-transparent bg-transparent shadow-none'
            }`}
        >
            <div
                className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 ease-out sm:px-6 lg:px-8 ${
                    scrolled ? 'h-14 sm:h-[60px]' : 'h-16 sm:h-[72px]'
                }`}
            >
                {/* Left Column: Brand Logo */}
                <div className="flex shrink-0 items-center justify-start">
                    <Link
                        href="/"
                        className="group flex items-center gap-2.5 select-none focus:outline-none"
                        aria-label="Beranda Jagain"
                    >
                        <img
                            src="/images/logo.png"
                            alt="jagain"
                            className="h-8 w-auto object-contain transition-transform group-hover:scale-105 sm:h-8.5"
                        />
                    </Link>
                </div>

                {/* Center Column: Desktop Navigation (Single-Page Anchor Scroll) */}
                <nav
                    aria-label="Navigasi Utama"
                    className="hidden min-w-0 flex-1 items-center justify-center gap-1 border-0 px-2 font-sans outline-none lg:flex xl:gap-1.5"
                >
                    {navItems.map((item) => {
                        const active = isHomePage
                            ? activeSection === item.id
                            : false;
                        return (
                            <a
                                key={item.id}
                                href={
                                    isHomePage ? `#${item.id}` : `/#${item.id}`
                                }
                                onClick={(e) => handleNavClick(e, item.id)}
                                className={`inline-flex h-8.5 cursor-pointer items-center justify-center rounded-xl border-0 px-3 text-xs font-semibold whitespace-nowrap transition-all duration-200 outline-none select-none focus:ring-0 focus:outline-none xl:px-3.5 xl:text-sm ${
                                    active
                                        ? scrolled || !isHomePage
                                            ? 'bg-neutral-950 font-bold text-white shadow-xs'
                                            : 'bg-black font-bold text-white shadow-xs'
                                        : scrolled || !isHomePage
                                          ? 'text-neutral-600 hover:bg-neutral-100 hover:text-black'
                                          : 'text-black/85 hover:bg-black/10 hover:text-black'
                                }`}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>

                {/* Right Column: Masuk & Actions */}
                <div className="hidden shrink-0 items-center justify-end gap-2 font-sans md:flex xl:gap-2.5">
                    {user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-xl border-0 px-3 text-xs text-neutral-800 transition-all outline-none focus:ring-0 focus:outline-none xl:text-sm ${
                                    scrolled
                                        ? 'bg-neutral-100 hover:bg-neutral-200/70'
                                        : 'bg-black/10 backdrop-blur-sm hover:bg-black/15'
                                }`}
                            >
                                <div className="flex size-5.5 shrink-0 items-center justify-center rounded-lg bg-[#10e57a] text-[11px] font-black text-black">
                                    {user.name
                                        ? user.name.charAt(0).toUpperCase()
                                        : 'U'}
                                </div>
                                <span className="max-w-[100px] truncate text-xs font-semibold xl:max-w-[130px] xl:text-sm">
                                    {user.name}
                                </span>
                                <ChevronDown className="size-3.5 shrink-0 text-neutral-500" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="end"
                                className="mt-2 w-56 rounded-2xl border border-neutral-200 bg-white p-2 text-neutral-900 shadow-2xl backdrop-blur-xl"
                            >
                                <DropdownMenuLabel className="px-3 py-2 font-normal">
                                    <p className="text-xs font-bold text-neutral-900">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-[11px] text-neutral-500">
                                        {user.email}
                                    </p>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator className="my-1 bg-neutral-100" />

                                {user.is_admin && (
                                    <>
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/admin/dashboard"
                                                className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                            >
                                                <LayoutDashboard className="size-3.5 text-emerald-600" />
                                                <span>Pusat Kendali Admin</span>
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/admin/reports"
                                                className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                            >
                                                <Flame className="size-3.5 text-neutral-700" />
                                                <span>Antrean Verifikasi</span>
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/admin/agencies"
                                                className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                            >
                                                <Building2 className="size-3.5 text-neutral-500" />
                                                <span>Kelola Instansi</span>
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator className="my-1 bg-neutral-100" />
                                    </>
                                )}

                                {user.is_agency && (
                                    <>
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/opd/dashboard"
                                                className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                            >
                                                <LayoutDashboard className="size-3.5 text-emerald-600" />
                                                <span>Beranda OPD</span>
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href="/opd/tugas"
                                                className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                            >
                                                <FileText className="size-3.5 text-neutral-500" />
                                                <span>Daftar Penugasan</span>
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator className="my-1 bg-neutral-100" />
                                    </>
                                )}

                                <DropdownMenuItem asChild>
                                    <Link
                                        href="/laporan-saya"
                                        className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                    >
                                        <FileText className="size-3.5 text-neutral-500" />
                                        <span>Laporan Saya</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link
                                        href="/settings/profile"
                                        className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                    >
                                        <UserIcon className="size-3.5 text-neutral-500" />
                                        <span>Profil & Keamanan</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="my-1 bg-neutral-100" />
                                <DropdownMenuItem asChild>
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100"
                                    >
                                        <LogOut className="size-3.5 text-neutral-600" />
                                        <span>Keluar</span>
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link
                                href="/login"
                                className={`inline-flex h-9 items-center justify-center rounded-full border px-4 text-xs font-bold shadow-2xs transition-all duration-200 hover:scale-105 active:scale-95 xl:text-sm ${
                                    scrolled
                                        ? 'border-neutral-200/90 bg-white/80 text-neutral-900 hover:bg-neutral-100 hover:text-black'
                                        : 'border-black/20 bg-black/5 text-neutral-950 backdrop-blur-xs hover:bg-black/10 hover:text-black'
                                }`}
                            >
                                Masuk
                            </Link>
                            <Link
                                href="/register"
                                className="inline-flex h-9 items-center justify-center rounded-full bg-black px-4.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-neutral-800 hover:shadow-md active:scale-95 xl:text-sm"
                            >
                                Daftar
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Action Area */}
                <div className="flex items-center gap-2 md:hidden">
                    {!user && (
                        <Link
                            href="/login"
                            className={`inline-flex h-8 items-center justify-center rounded-full border px-3 text-xs font-bold transition-all duration-200 hover:scale-105 active:scale-95 ${
                                scrolled
                                    ? 'border-neutral-200 bg-neutral-100 text-neutral-900'
                                    : 'border-black/20 bg-black/10 text-neutral-950 backdrop-blur-xs'
                            }`}
                        >
                            Masuk
                        </Link>
                    )}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl p-2 text-neutral-800 transition-colors select-none hover:bg-neutral-100 focus:ring-2 focus:ring-[#10e57a]/50 focus:outline-none"
                        aria-label={
                            mobileMenuOpen
                                ? 'Tutup menu navigasi'
                                : 'Buka menu navigasi'
                        }
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {mobileMenuOpen ? (
                            <X className="size-6 text-emerald-600" />
                        ) : (
                            <Menu className="size-6 text-neutral-900" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer / Dropdown */}
            {mobileMenuOpen && (
                <div
                    id="mobile-navigation"
                    role="navigation"
                    aria-label="Navigasi Utama Mobile"
                    className="max-h-[calc(100vh-4rem)] w-full max-w-full animate-in space-y-4 overflow-x-hidden overflow-y-auto border-b border-neutral-200/90 bg-white/98 px-4 py-5 text-neutral-900 shadow-2xl backdrop-blur-3xl duration-200 fade-in slide-in-from-top-2 sm:px-6 md:hidden"
                >
                    {/* User Role Card (If Logged In) */}
                    {user && (
                        <div className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/80 bg-neutral-50/90 p-3.5">
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#10e57a] text-sm font-black text-black shadow-xs">
                                    {user.name
                                        ? user.name.charAt(0).toUpperCase()
                                        : 'U'}
                                </div>
                                <div className="min-w-0">
                                    <div className="truncate text-xs font-bold text-neutral-950">
                                        {user.name}
                                    </div>
                                    <div className="truncate text-[11px] text-neutral-500">
                                        {user.email}
                                    </div>
                                </div>
                            </div>
                            <span className="shrink-0 rounded-full bg-neutral-200/80 px-2 py-0.5 text-[10px] font-bold text-neutral-800">
                                {user.is_admin
                                    ? 'Admin'
                                    : user.is_agency
                                      ? 'OPD'
                                      : 'Masyarakat'}
                            </span>
                        </div>
                    )}

                    {/* On-Page Navigation Links */}
                    <div className="space-y-1">
                        <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                            Navigasi Konten
                        </div>
                        {navItems.map((item) => {
                            const active =
                                isHomePage && activeSection === item.id;
                            return (
                                <a
                                    key={item.id}
                                    href={
                                        isHomePage
                                            ? `#${item.id}`
                                            : `/#${item.id}`
                                    }
                                    onClick={(e) => {
                                        setMobileMenuOpen(false);
                                        handleNavClick(e, item.id);
                                    }}
                                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                                        active
                                            ? 'bg-[#10e57a] font-bold text-black'
                                            : 'text-neutral-700 hover:bg-neutral-100 hover:text-black'
                                    }`}
                                >
                                    <span>{item.label}</span>
                                    <ArrowRight className="size-3.5 opacity-60" />
                                </a>
                            );
                        })}
                    </div>

                    {/* Role-Specific Navigation Links */}
                    {user?.is_admin && (
                        <div className="space-y-1 border-t border-neutral-100 pt-2">
                            <div className="flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
                                <LayoutDashboard className="size-3" />
                                <span>Pusat Kendali Admin</span>
                            </div>
                            <Link
                                href="/admin/dashboard"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <LayoutDashboard className="size-3.5 text-emerald-600" />
                                <span>Pusat Kendali Admin</span>
                            </Link>
                            <Link
                                href="/admin/reports"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <Flame className="size-3.5 text-neutral-700" />
                                <span>Antrean & Laporan Karhutla</span>
                            </Link>
                            <Link
                                href="/admin/agencies"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <Building2 className="size-3.5 text-neutral-600" />
                                <span>Instansi & OPD</span>
                            </Link>
                            <Link
                                href="/admin/categories"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <Tags className="size-3.5 text-neutral-600" />
                                <span>Kategori Karhutla</span>
                            </Link>
                            <Link
                                href="/admin/audit-logs"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <History className="size-3.5 text-neutral-600" />
                                <span>Riwayat Aktivitas</span>
                            </Link>
                        </div>
                    )}

                    {user?.is_agency && (
                        <div className="space-y-1 border-t border-neutral-100 pt-2">
                            <div className="flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
                                <Building2 className="size-3" />
                                <span>Operasional Petugas OPD</span>
                            </div>
                            <Link
                                href="/opd/dashboard"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <LayoutDashboard className="size-3.5 text-emerald-600" />
                                <span>Beranda OPD</span>
                            </Link>
                            <Link
                                href="/opd/tugas"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <FileText className="size-3.5 text-neutral-600" />
                                <span>Daftar Penugasan Lapangan</span>
                            </Link>
                        </div>
                    )}

                    {/* Citizen & Account Links */}
                    {user ? (
                        <div className="space-y-1 border-t border-neutral-100 pt-2">
                            <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                                Akun & Pengaturan
                            </div>
                            <Link
                                href="/laporan-saya"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <FileText className="size-3.5 text-neutral-600" />
                                <span>Laporan Saya</span>
                            </Link>
                            <Link
                                href="/settings/profile"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
                            >
                                <UserIcon className="size-3.5 text-neutral-600" />
                                <span>Profil & Keamanan Akun</span>
                            </Link>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50"
                            >
                                <LogOut className="size-3.5" />
                                <span>Keluar dari Akun</span>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-2 border-t border-neutral-100 pt-3">
                            <Link
                                href="/login"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-100 px-4 py-2.5 text-center text-xs font-bold text-neutral-900 transition-all duration-200 hover:bg-neutral-200/80 active:scale-95"
                            >
                                <LogIn className="size-3.5" />
                                <span>Masuk</span>
                            </Link>
                            <Link
                                href="/register"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-4 py-2.5 text-center text-xs font-bold text-white shadow-xs transition-all duration-200 hover:bg-neutral-900 active:scale-95"
                            >
                                <PlusCircle className="size-3.5" />
                                <span>Daftar</span>
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}
