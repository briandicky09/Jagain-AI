import { Form, Head, Link } from '@inertiajs/react';
import { ShieldCheck } from 'lucide-react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Spinner } from '@/components/ui/spinner';
import { home, login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    return (
        <>
            <Head title="Daftar Akun Warga - Jagain" />

            {/* Top Brand Logo */}
            <div className="mb-6">
                <Link
                    href={home()}
                    className="group inline-block focus:outline-hidden"
                >
                    <img
                        src="/images/logo.png"
                        alt="jagain"
                        className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                </Link>
            </div>

            {/* Title & Subtitle Header */}
            <div className="mb-5">
                <div className="mb-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                        Khusus Warga Pelapor
                    </span>
                </div>
                <h1 className="flex items-center gap-1.5 text-2xl font-bold tracking-tight text-gray-900 sm:text-[28px]">
                    Daftar Akun Warga
                    <span className="inline-block transition-transform hover:rotate-12">
                        👋
                    </span>
                </h1>
                <p className="mt-1 text-sm font-normal text-gray-500">
                    Lengkapi data diri untuk mendaftar sebagai warga pemantau
                    karhutla.
                </p>
            </div>

            {/* Notice: Hanya Warga yang Mendaftar */}
            <div className="mb-5 rounded-xl border border-emerald-200/90 bg-emerald-50/70 p-3.5 text-xs text-emerald-900 shadow-2xs">
                <div className="flex items-center gap-2 font-semibold">
                    <ShieldCheck className="size-4 shrink-0 text-emerald-700" />
                    <span>Pendaftaran Khusus Warga (Masyarakat)</span>
                </div>
                <p className="mt-1 pl-6 text-[11px] leading-relaxed text-emerald-800">
                    Pendaftaran mandiri diperuntukkan bagi warga pelapor. Akun
                    petugas instansi (OPD) dibuat langsung oleh Administrator
                    sistem.
                </p>
            </div>

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-3.5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="space-y-3.5">
                            {/* Full Name Input */}
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-semibold text-gray-700"
                                >
                                    Nama Lengkap
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    placeholder="Budi Santoso"
                                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 shadow-2xs outline-hidden transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-[#10e57a] focus:bg-white focus:ring-2 focus:ring-[#10e57a]/20 sm:h-12"
                                />
                                <InputError message={errors.name} />
                            </div>

                            {/* Email Input */}
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-gray-700"
                                >
                                    Alamat Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    tabIndex={2}
                                    autoComplete="email"
                                    placeholder="nama@email.com"
                                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 shadow-2xs outline-hidden transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-[#10e57a] focus:bg-white focus:ring-2 focus:ring-[#10e57a]/20 sm:h-12"
                                />
                                <InputError message={errors.email} />
                            </div>

                            {/* Password Input */}
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-semibold text-gray-700"
                                >
                                    Kata Sandi
                                </label>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    placeholder="Minimal 8 karakter"
                                    passwordrules={passwordRules}
                                    className="h-11 rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 shadow-2xs transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-[#10e57a] focus:bg-white focus:ring-2 focus:ring-[#10e57a]/20 sm:h-12"
                                />
                                <InputError message={errors.password} />
                            </div>

                            {/* Confirm Password Input */}
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="password_confirmation"
                                    className="block text-sm font-semibold text-gray-700"
                                >
                                    Konfirmasi Kata Sandi
                                </label>
                                <PasswordInput
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    placeholder="Ulangi kata sandi"
                                    passwordrules={passwordRules}
                                    className="h-11 rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 shadow-2xs transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-[#10e57a] focus:bg-white focus:ring-2 focus:ring-[#10e57a]/20 sm:h-12"
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            {/* Action Buttons Row */}
                            <div className="grid grid-cols-2 gap-3.5 pt-2">
                                <button
                                    type="submit"
                                    tabIndex={5}
                                    disabled={processing}
                                    data-test="register-user-button"
                                    className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border-0 bg-gradient-to-r from-[#10e57a] to-[#05d96c] text-sm font-bold tracking-normal text-gray-950 shadow-xs transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-60 sm:h-12"
                                >
                                    {processing ? (
                                        <Spinner className="size-4 text-gray-950" />
                                    ) : (
                                        'Daftar'
                                    )}
                                </button>

                                <Link
                                    href={login()}
                                    tabIndex={6}
                                    className="flex h-11 items-center justify-center rounded-xl border border-gray-300 bg-white text-center text-sm font-bold tracking-normal text-gray-800 shadow-xs transition-all hover:bg-gray-50 active:scale-[0.99] sm:h-12"
                                >
                                    Masuk
                                </Link>
                            </div>

                            {/* OPD Officer Note */}
                            <p className="pt-2 text-center text-xs text-gray-500">
                                Petugas Instansi / OPD?{' '}
                                <Link
                                    href={login()}
                                    className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                                >
                                    Masuk dengan Akun OPD
                                </Link>
                            </p>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: '',
    description: '',
};
