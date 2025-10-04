"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from '@/components/ui/breadcrumb';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { 
  Home, 
  Stethoscope, 
  FileText, 
  TrendingUp, 
  Users,
  Languages,
  Cloud,
  Calendar,
  Heart,
  Droplets,
  ShieldCheck,
  Package,
  Search,
  Bell
} from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();
  const { language, toggleLanguage, t } = useLanguage();

  const navItems = [
    { href: '/', icon: Home, label: t('nav.dashboard') },
    { href: '/weather', icon: Cloud, label: t('nav.weather') },
    { href: '/crop-doctor', icon: Stethoscope, label: t('nav.cropDoctor') },
    { href: '/scheduler', icon: Calendar, label: t('nav.scheduler') },
    { href: '/livestock', icon: Heart, label: t('nav.livestock') },
    { href: '/irrigation', icon: Droplets, label: t('nav.irrigation') },
    { href: '/finance', icon: ShieldCheck, label: t('nav.finance') },
    { href: '/market', icon: TrendingUp, label: t('nav.market') },
    { href: '/sell-produce', icon: Package, label: t('nav.sellProduce') },
    { href: '/marketplace', icon: TrendingUp, label: t('nav.marketplace') },
    { href: '/scheme-mitra', icon: FileText, label: t('nav.schemeMitra') },
    { href: '/community', icon: Users, label: t('nav.community') },
  ];

  const mobileItems = [
    { href: '/', icon: Home, label: t('nav.dashboard') },
    { href: '/market', icon: TrendingUp, label: t('nav.market') },
    { href: '/weather', icon: Cloud, label: t('nav.weather') },
    { href: '/finance', icon: ShieldCheck, label: t('nav.finance') },
    { href: '/community', icon: Users, label: t('nav.community') },
  ];

  const currentItem = navItems.find((i) => i.href === pathname);

  return (
    <nav className="sticky top-0 z-50 border-b border-border/40 bg-transparent backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="group flex items-center space-x-2">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent ring-1 ring-white/10">
                <div className="absolute inset-0 -z-10 blur-md opacity-60 bg-gradient-to-br from-primary/70 to-accent/60" />
                <span className="sr-only">Logo</span>
              </div>
              <span className="font-bold text-lg hidden sm:inline text-foreground/90 group-hover:text-foreground">
                {t('dashboard.title')}
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center flex-1 justify-center px-4">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                placeholder={t('common.searchPlaceholder') || 'Search'}
                className="pl-9 bg-secondary/30 border border-border/40 text-foreground/90 placeholder:text-foreground/50 backdrop-blur-xl"
                aria-label="Search"
              />
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLanguage}
              className="relative bg-secondary/30 hover:bg-secondary/40 border border-border/40"
              aria-label="Toggle language"
            >
              <Languages className="h-5 w-5" />
              <span className="absolute -bottom-1 -right-1 text-[10px] font-bold bg-primary text-primary-foreground rounded px-1 shadow-sm">
                {language.toUpperCase()}
              </span>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <div className="flex overflow-x-auto no-scrollbar space-x-1 py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className="flex-shrink-0 flex items-center space-x-2 px-3 py-2 bg-secondary/30 hover:bg-secondary/40 border border-border/40 shadow-sm"
                    size="sm"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium whitespace-nowrap">
                      {item.label}
                    </span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile bottom tab bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-7xl px-4 md:hidden safe-bottom">
         <div className="rounded-2xl bg-secondary/40 backdrop-blur-xl border border-border/40 shadow-lg ring-1 ring-white/5">
           <div className="flex items-center justify-between px-2 py-2">
             {mobileItems.map((item) => {
               const Icon = item.icon;
               const isActive = pathname === item.href;
               return (
                 <Link key={item.href} href={item.href} aria-label={item.label} className="flex-1">
                   <Button
                     variant="ghost"
                     size="icon"
                     className={`h-10 w-full rounded-xl transition-colors ${isActive ? 'bg-primary/20 text-primary' : 'text-foreground/80 hover:text-foreground'}`}
                   >
                     <Icon className="h-5 w-5" />
                   </Button>
                 </Link>
               );
             })}
             <div className="flex items-center space-x-1">
               <Button
                 variant="ghost"
                 size="icon"
                 className="relative bg-secondary/30 hover:bg-secondary/40 border border-border/40"
                 aria-label="Notifications"
               >
                 <Bell className="h-5 w-5" />
                 <span className="absolute -top-1 -right-1 size-2 rounded-full bg-destructive ring-2 ring-background" />
               </Button>
               <Button
                 variant="ghost"
                 size="icon"
                 onClick={toggleLanguage}
                 className="relative bg-secondary/30 hover:bg-secondary/40 border border-border/40"
                 aria-label="Toggle language"
               >
                 <Languages className="h-5 w-5" />
                 <span className="absolute -bottom-1 -right-1 text-[10px] font-bold bg-primary text-primary-foreground rounded px-1 shadow-sm">
                   {language.toUpperCase()}
                 </span>
               </Button>
               <DropdownMenu>
                 <DropdownMenuTrigger asChild>
                   <Button
                     variant="ghost"
                     size="icon"
                     className="relative bg-secondary/30 hover:bg-secondary/40 border border-border/40"
                     aria-label="Profile menu"
                   >
                     <Avatar className="h-6 w-6">
                       <AvatarFallback>JZ</AvatarFallback>
                     </Avatar>
                   </Button>
                 </DropdownMenuTrigger>
                 <DropdownMenuContent align="end" className="min-w-56">
                   <DropdownMenuLabel>James Z</DropdownMenuLabel>
                   <DropdownMenuSeparator />
                   <DropdownMenuItem>
                     <Link href="/profile" className="flex items-center gap-2 w-full">
                       <Users className="h-4 w-4" />
                       <span>Profile</span>
                     </Link>
                   </DropdownMenuItem>
                   <DropdownMenuItem>
                     <Link href="/settings" className="flex items-center gap-2 w-full">
                       <ShieldCheck className="h-4 w-4" />
                       <span>Settings</span>
                     </Link>
                   </DropdownMenuItem>
                   <DropdownMenuSeparator />
                   <DropdownMenuItem>
                     <button className="w-full text-left">Sign out</button>
                   </DropdownMenuItem>
                 </DropdownMenuContent>
               </DropdownMenu>
             </div>
           </div>
         </div>
       </div>
      {/* Breadcrumbs */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{currentItem?.label || t('nav.dashboard')}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>
    </nav>
  );
}