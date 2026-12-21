import React, { type ComponentPropsWithoutRef } from 'react';

export default function AppLogoIcon({
    className = '',
    alt = 'Jagain Emblem',
    fill: _fill,
    stroke: _stroke,
    ...props
}: ComponentPropsWithoutRef<'img'> & { fill?: string; stroke?: string }) {
    return (
        <img
            src="/images/logo-icon.png"
            alt={alt}
            className={`object-contain ${className}`}
            {...props}
        />
    );
}
