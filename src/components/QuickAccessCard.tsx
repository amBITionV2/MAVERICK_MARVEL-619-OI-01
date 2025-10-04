"use client";

import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import Link from 'next/link';

interface QuickAccessCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color?: string;
}

export function QuickAccessCard({ 
  title, 
  description, 
  icon: Icon, 
  href,
  color = 'bg-primary'
}: QuickAccessCardProps) {
  return (
    <Link href={href}>
      <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="flex items-start space-x-3">
          <div className={`${color} p-3 rounded-lg flex-shrink-0`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-base mb-1">{title}</h4>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
          </div>
        </div>
      </Card>
    </Link>
  );
}