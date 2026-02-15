import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const DocsLayout = ({ children }) => {
  const location = useLocation();

  const navItems = [
    {
      title: "Getting Started",
      links: [
        { name: "Introduction", path: "/docs" },
        { name: "Authentication", path: "/docs/auth" },
        { name: "Rate Limits", path: "/docs/rate-limits" },
      ]
    },
    {
      title: "Endpoints",
      links: [
        { name: "POST /analyze", path: "/docs/endpoints/analyze" },
        { name: "GET /analysis/:id", path: "/docs/endpoints/get-analysis" },
        { name: "POST /webhook/verify", path: "/docs/endpoints/webhook-verify" },
      ]
    }
  ];

  return (
    <div className="bg-black text-white pt-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 space-y-8 lg:sticky lg:top-32 h-fit shrink-0">
          {navItems.map((section, idx) => (
            <div key={idx}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">{section.title}</h4>
              <ul className="space-y-2 text-sm">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link 
                      to={link.path}
                      className={`block py-1 hover:text-white transition-colors ${
                        location.pathname === link.path ? 'text-white font-bold' : 'text-white/60'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* Content Area */}
        <main className="flex-1 max-w-3xl pb-24">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DocsLayout;
