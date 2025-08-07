'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image, { StaticImageData } from 'next/image';
import Logo from '../../../components/assets/diverselogoblack.svg';
import events from '../../../components/assets/events.svg';
import ticket from '../../../components/assets/ticket.svg';
import blogs from '../../../components/assets/blog.svg';
import updates from '../../../components/assets/updates.svg';
import category from '../../../components/assets/category.svg';
import gallery from '../../../components/assets/gallery.svg';
import faqs from '../../../components/assets/faq.svg';
import customers from '../../../components/assets/customers.svg';

import { deleteCookie, getCookie } from 'cookies-next';
import {
  Calendar,
  Ticket,
  FileText,
  HelpCircle,
  Users,
  User,
  LogOut,
  Menu,
  X,
  LucideIcon,
} from 'lucide-react';
import { Image as ImageIcon } from 'lucide-react';
import showNotify from '../../../utils/notify';
import Head from 'next/head';

interface NavigationItem {
  name: string;
  icon?: LucideIcon;
  href: string;
  imageIcon?: any;
}

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (pathname === '/admin' || pathname === '/admin/') {
      router.replace('/admin/events');
    }
  }, [pathname, router]);

  const navigationItems: NavigationItem[] = [
    { name: 'Events', imageIcon: events, href: '/admin/events' },
    { name: 'Ticketing', imageIcon: ticket, href: '/admin/ticketing' },
    { name: 'Updates', imageIcon: updates, href: '/admin/updates' },
    { name: 'Category', imageIcon: category, href: '/admin/category' },
    { name: 'Gallery', imageIcon: gallery, href: '/admin/gallery' },
    { name: 'FAQs', imageIcon: faqs, href: '/admin/faqs' },
    { name: 'Customers', imageIcon: customers, href: '/admin/customers' },
  ];

  return (
    
    <>
        <Head>
                <title>Diverse Creation</title>
                <link
                    rel="icon"
                    href="/Favicon.png"
                    type="image/png"
                    sizes="32x32"
                />
            </Head>
   
    
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-80 bg-white shadow-lg flex flex-col transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
        `}
      >
        <div className="flex-1 p-6">
          {/* Logo & Close Button */}
          <div className="mb-12 flex items-center justify-between">
            <div className="flex items-center">
              <Image src={Logo} alt="Logo" width={130} height={130} />
            </div>
            <button
              className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav>
            <ul className="space-y-2 !list-none">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`w-full flex py-3 px-4 rounded-lg transition-all duration-200 list-none ${
                        isActive
                          ? 'bg-green-50 text-green-700 font-semibold border-l-4 border-green-500 shadow-sm'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                      }`}
                      onClick={() => {
                        if (window.innerWidth < 1024) setIsSidebarOpen(false);
                      }}
                    >
                      {item.imageIcon ? (
                        <Image
                          src={item.imageIcon}
                          alt={`${item.name} icon`}
                          width={20}
                          height={20}
                          className={`mr-3 transition-all duration-200 ${
                            isActive
                              ? 'filter-green-active'
                              : 'filter-gray-default'
                          }`}
                        />
                      ) : item.icon ? (
                        <item.icon size={20} className="mr-3" />
                      ) : null}

                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* User Info & Logout */}
        <div className="p-6 border-t border-gray-100 h-50">
          <button
            className="w-full flex items-center justify-center cursor-pointer py-3 px-4 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors font-medium"
            onClick={() => {
              deleteCookie('token');
              showNotify('success', 'Logged out successfully');
              router.push('/login');
            }}
          >
            <LogOut size={18} className="mr-2" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto transition-all duration-300 ease-in-out ml-0 lg:ml-80">
        {/* Hamburger Menu */}
        <div className="lg:hidden flex justify-end mb-4">
          <button
            className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
        <div className="">{children}</div>
      </main>
    </div>
    </>

  );
};

export default Layout;