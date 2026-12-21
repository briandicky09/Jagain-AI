export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    role?: 'ADMIN' | 'AGENCY' | 'COMMUNITY' | (string & {});
    role_label?: string;
    phone?: string | null;
    is_admin?: boolean;
    is_agency?: boolean;
    is_community?: boolean;
    account_status?: string;
    agency?: {
        id: number;
        name: string;
        code?: string;
        jurisdiction?: string;
    } | null;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};

export type Passkey = {
    id: number;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
