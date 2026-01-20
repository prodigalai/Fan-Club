'use client';

import { Sidebar } from '@/components/sidebar';
import { Feed } from '@/components/feed';
import { SuggestionsSidebar } from '@/components/suggestions-sidebar';

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Feed */}
      <main className="flex-1 ml-72">
        <div className="flex h-screen justify-center">
          <Feed />
          <SuggestionsSidebar />
        </div>
      </main>
    </div>
  );
}
