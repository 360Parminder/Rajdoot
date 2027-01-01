import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Home01Icon, BookOpen01Icon, CodeIcon, ComputerTerminal01Icon, GlobeIcon, CloudServerIcon, ArrowRight01Icon, PlayCircleIcon, DeliveryBox01Icon, FingerPrintScanIcon, CodeFolderIcon } from 'hugeicons-react';
import { useAuth } from '../hooks/useAuth';
import { cn } from "../lib/utils";

const Documentation = () => {
  const [activeSection, setActiveSection] = useState('home');

  const sidebarGroups = [
    {
      title: null,
      items: [
        { id: 'home', label: 'Home', icon: <Home01Icon size={16} /> },
        { id: 'getting-started', label: 'Getting started', icon: <PlayCircleIcon size={16} /> },
        { id: 'guides', label: 'Guides', icon: <BookOpen01Icon size={16} /> },
        { id: 'ui-components', label: 'UI Components', icon: <DeliveryBox01Icon size={16} /> },
        { id: 'api-reference', label: 'API Reference', icon: <CodeFolderIcon size={16} /> },
      ]
    },
    {
      title: 'Core concepts',
      items: [
        { id: 'intro', label: 'Introduction' },
        { id: 'users', label: 'Users' },
        { id: 'organizations', label: 'Organizations' },
        { id: 'sessions', label: 'Session management' },
        { id: 'security', label: 'Security at Rajdoot' },
      ]
    },
    {
      title: 'SDK Reference',
      items: [
        { id: 'nextjs', label: 'Next.js', icon: <div className={cn('w-4', 'h-4', 'rounded-full', 'bg-black', 'dark:bg-white', 'text-white', 'dark:text-black', 'flex', 'items-center', 'justify-center', 'text-[8px]', 'font-bold')}>N</div> },
        { id: 'react', label: 'React', icon: <GlobeIcon size={16} /> },
        { id: 'javascript', label: 'Javascript', icon: <ComputerTerminal01Icon size={16} /> },
        { id: 'nodejs', label: 'Node.js', icon: <CloudServerIcon size={16} /> },
        { id: 'remix', label: 'Remix', icon: <div className={cn('w-4', 'h-4', 'rounded-full', 'bg-black', 'dark:bg-white', 'text-white', 'dark:text-black', 'flex', 'items-center', 'justify-center', 'text-[8px]', 'font-bold')}>R</div> },
      ],
      showMore: 'See all frameworks'
    },
    {
      title: 'Reference',
      items: [
        { id: 'frontend-api', label: 'Frontend API' },
        { id: 'backend-api', label: 'Backend API' },
        { id: 'backend-sdk', label: 'Backend SDK' },
      ]
    }
  ];

  const quickLinks = [
    {
      title: 'Quickstarts & Tutorials',
      description: 'Explore our end-to-end tutorials and getting started guides for different application stacks using Rajdoot.',
      icon: <PlayCircleIcon strokeWidth={1.5} size={22} className={cn('text-neutral-700', 'dark:text-neutral-300')} />
    },
    {
      title: 'UI Components',
      description: 'Rajdoot\'s pre-built UI components give you a beautiful, fully-functional user management experience in minutes.',
      icon: <DeliveryBox01Icon strokeWidth={1.5} size={22} className={cn('text-neutral-700', 'dark:text-neutral-300')} />
    },
    {
      title: 'Security',
      description: 'Learn about our security practices, compliance standards, and data protection policies.',
      icon: <FingerPrintScanIcon strokeWidth={1.5} size={22} className={cn('text-neutral-700', 'dark:text-neutral-300')} />
    },
    {
      title: 'API Reference',
      description: 'Dig into our API reference documentation and SDKs. We have everything you need to get started setting up messaging.',
      icon: <CodeFolderIcon strokeWidth={1.5} size={22} className={cn('text-neutral-700', 'dark:text-neutral-300')} />
    }
  ];

  const frameworks = [
    {
      name: 'Next.js',
      description: 'Easily add secure, beautiful, and fast messaging to Next.js with Rajdoot.',
      icon: <div className={cn('w-8', 'h-8', 'rounded-full', 'bg-black', 'text-white', 'flex', 'items-center', 'justify-center', 'text-sm', 'font-bold')}>N</div>
    },
    {
      name: 'Gatsby',
      description: 'Learn about installing and initializing Rajdoot in a new Gatsby application.',
      icon: <div className={cn('w-8', 'h-8', 'rounded-full', 'bg-purple-600', 'text-white', 'flex', 'items-center', 'justify-center', 'text-sm', 'font-bold')}>G</div>
    },
    {
      name: 'Remix',
      description: 'Get started installing and initializing Rajdoot in a new Remix application.',
      icon: <div className={cn('w-8', 'h-8', 'rounded-full', 'bg-black', 'dark:bg-white', 'text-white', 'dark:text-black', 'flex', 'items-center', 'justify-center', 'text-sm', 'font-bold')}>R</div>
    },
    {
      name: 'React',
      description: 'Get started installing and initializing Rajdoot in a new Create React App.',
      icon: <div className={cn('w-8', 'h-8', 'rounded-full', 'bg-[#61DAFB]', 'text-black', 'flex', 'items-center', 'justify-center', 'text-sm', 'font-bold')}>⚛</div>
    },
    {
      name: 'Redwood',
      description: 'Grow your RedwoodJS application with Rajdoot user management.',
      icon: <div className={cn('w-8', 'h-8', 'rounded-full', 'bg-[#BF4722]', 'text-white', 'flex', 'items-center', 'justify-center', 'text-sm', 'font-bold')}>RW</div>
    },
    {
      name: 'Expo',
      description: 'Use Rajdoot with Expo to authenticate users in your React Native application.',
      icon: <div className={cn('w-8', 'h-8', 'rounded-full', 'bg-black', 'dark:bg-white', 'text-white', 'dark:text-black', 'flex', 'items-center', 'justify-center', 'text-sm', 'font-bold')}>^</div>
    }
  ];

  return (
    <div className={cn('flex', 'min-h-screen', 'bg-[#F5F7FB]', 'dark:bg-[#050C20]', 'pt-20', 'font-sans', 'text-left', 'transition-colors', 'duration-300')}>

      {/* Sidebar */}
      <aside className={cn('w-[280px]', 'hidden', 'md:block', 'flex-shrink-0', 'border-r', 'border-slate-200', 'dark:border-blue-900/50', 'bg-[#EAEEF6]', 'dark:bg-[#081330]', 'h-[calc(100vh-80px)]', 'sticky', 'top-20', 'overflow-y-auto')}>
        <nav className={cn('p-4', 'space-y-8', 'mt-2')}>
          {sidebarGroups.map((group, index) => (
            <div key={index}>
              {group.title && (
                <h4 className={cn('text-[12px]', 'font-semibold', 'text-slate-400', 'uppercase', 'tracking-wider', 'mb-2', 'px-3')}>
                  {group.title}
                </h4>
              )}
              <ul className="space-y-[2px]">
                {group.items.map(item => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-1.5 text-[14px] rounded-lg transition-colors ${activeSection === item.id
                        ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 font-semibold border-l-2 border-sky-500'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                    >
                      {item.icon && <span className={cn('flex-shrink-0', 'opacity-70')}>{item.icon}</span>}
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {group.showMore && (
                <button className={cn('flex', 'items-center', 'gap-1', 'px-3', 'mt-3', 'text-[13px]', 'font-medium', 'text-sky-600', 'hover:text-sky-700', 'dark:text-sky-400', 'dark:hover:text-sky-300')}>
                  {group.showMore} <ArrowRight01Icon size={14} />
                </button>
              )}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className={cn('flex-1', 'overflow-x-hidden', 'p-6', 'md:p-10', 'lg:p-16')}>
        <div className={cn('max-w-[850px]', 'mx-auto')}>
          {activeSection === 'home' ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Header */}
              <div className="mb-14">
                <span className={cn('text-xs', 'font-semibold', 'tracking-wider', 'uppercase', 'text-sky-600', 'dark:text-sky-400', 'mb-3', 'block')}>
                  Get setup
                </span>
                <h1 className={cn('text-3xl', 'md:text-[40px]', 'leading-tight', 'font-bold', 'text-slate-950', 'dark:text-white', 'tracking-tight', 'mb-4')}>
                  Introducing the new Rajdoot documentation
                </h1>
                <p className={cn('text-[16px]', 'text-slate-600', 'dark:text-slate-400', 'max-w-2xl', 'leading-relaxed')}>
                  Find all the guides and resources you need to develop with Rajdoot.
                </p>
              </div>

              {/* Quick Links Grid */}
              <div className={cn('grid', 'sm:grid-cols-2', 'gap-4', 'mb-20')}>
                {quickLinks.map((link, index) => (
                  <div
                    key={index}
                    className={cn('border', 'border-slate-200', 'dark:border-slate-800/80', 'rounded-2xl', 'p-6', 'hover:border-sky-500/40', 'dark:hover:border-sky-500/40', 'transition-all', 'cursor-pointer', 'bg-white', 'dark:bg-[#070c18]', 'shadow-xs', 'flex', 'flex-col', 'items-start')}
                  >
                    <div className={cn('w-12', 'h-12', 'rounded-xl', 'border', 'border-sky-500/20', 'flex', 'items-center', 'justify-center', 'mb-5', 'bg-sky-500/10', 'text-sky-500')}>
                      {link.icon}
                    </div>
                    <h3 className={cn('text-[15px]', 'font-semibold', 'text-slate-900', 'dark:text-white', 'mb-2')}>{link.title}</h3>
                    <p className={cn('text-[14px]', 'leading-[1.6]', 'text-slate-500', 'dark:text-slate-400')}>
                      {link.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Frameworks Section */}
              <div className="mb-12">
                <h2 className={cn('text-xl', 'font-semibold', 'text-slate-900', 'dark:text-white', 'mb-2', 'tracking-tight')}>
                  Explore by frontend framework
                </h2>
                <p className={cn('text-[15px]', 'text-slate-600', 'dark:text-slate-400', 'mb-8')}>
                  Find all the guides and resources you need to develop with Rajdoot.
                </p>

                <div className={cn('grid', 'md:grid-cols-2', 'gap-x-12', 'gap-y-10')}>
                  {frameworks.map((fw, index) => (
                    <div key={index} className={cn('flex', 'gap-4', 'cursor-pointer', 'group')}>
                      <div className={cn('flex-shrink-0', 'pt-0.5', 'group-hover:scale-105', 'transition-transform')}>
                        {fw.icon}
                      </div>
                      <div>
                        <h4 className={cn('text-[15px]', 'font-semibold', 'text-slate-900', 'dark:text-white', 'mb-1', 'group-hover:text-sky-500', 'dark:group-hover:text-sky-400', 'transition-colors')}>
                          {fw.name}
                        </h4>
                        <p className={cn('text-[14px]', 'text-slate-500', 'dark:text-slate-400', 'leading-[1.5]')}>
                          {fw.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-10"
            >
              <h1 className={cn('text-3xl', 'font-bold', 'text-slate-900', 'dark:text-white', 'mb-6', 'tracking-tight')}>
                {sidebarGroups.flatMap(g => g.items).find(i => i.id === activeSection)?.label || 'Documentation Section'}
              </h1>
              <div className={cn('border', 'border-slate-200', 'dark:border-slate-800', 'rounded-2xl', 'p-8', 'bg-white', 'dark:bg-[#070c18]')}>
                <p className={cn('text-slate-500', 'dark:text-slate-400', 'text-center', 'py-12', 'text-[15px]')}>
                  Content for this section is currently being written. Please check back later.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Documentation;