import React, { ReactNode } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/../../resources/js/layouts/app-layout';
import { BreadcrumbItem } from '@/../../resources/js/types';
import "@/pages/desboard.css";

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'ADMIN PANEL', href: '/dashboard' },
];

interface Props {
  title: string;
  children: ReactNode; // 👈 allow page content inside
}

export default function App_Admin({ title, children }: Props) {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title={title} />
      <div className="p-4">{children}</div> {/* 👈 renders content */}
    </AppLayout>
  );
}
