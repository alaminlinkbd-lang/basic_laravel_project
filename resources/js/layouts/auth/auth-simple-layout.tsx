import AppLogoIcon from '@/components/app-logo-icon';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link href={route('index')} className="flex flex-col items-center gap-2 font-medium">
                                                        <h1 className="">Admin</h1>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className="text-xl font-medium">Log in account</h1>
                            
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
