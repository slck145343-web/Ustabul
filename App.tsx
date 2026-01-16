
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CreateAdView from './components/CreateAdView';
import MessagesView from './components/MessagesView';
import ProfileView from './components/ProfileView';
import AuthView from './components/AuthView';
import { AppTab, Ad } from './types';

// Main Application Component for UstaBul Handyman Platform
// Fix: Added full implementation and default export to resolve "is not a module" error in index.tsx
const App: React.FC = () => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [ads, setAds] = useState<Ad[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  const handleLogin = (userData: { name: string; email: string }) => {
    setUser(userData);
    setActiveTab(AppTab.HOME);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab(AppTab.HOME);
    setActiveChatId(null);
  };

  const handleAdPublished = (newAd: Ad) => {
    setAds([newAd, ...ads]);
    setActiveTab(AppTab.HOME);
  };

  const handleSelectUsta = (id: string) => {
    setActiveChatId(id);
    setActiveTab(AppTab.MESSAGES);
  };

  // Auth screen if user is not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-white max-w-md mx-auto flex flex-col shadow-xl overflow-hidden relative">
        <AuthView onLogin={handleLogin} />
      </div>
    );
  }

  // Component router based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return (
          <HomeView 
            ads={ads} 
            onStartAd={() => setActiveTab(AppTab.CREATE_AD)} 
            onSelectUsta={handleSelectUsta} 
          />
        );
      case AppTab.CREATE_AD:
        return <CreateAdView onAdPublished={handleAdPublished} />;
      case AppTab.MESSAGES:
        return <MessagesView initialChatId={activeChatId} />;
      case AppTab.PROFILE:
        return <ProfileView user={user} onLogout={handleLogout} />;
      default:
        return (
          <HomeView 
            ads={ads} 
            onStartAd={() => setActiveTab(AppTab.CREATE_AD)} 
            onSelectUsta={handleSelectUsta} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto flex flex-col shadow-2xl overflow-hidden relative border-x border-gray-100">
      <Header 
        onProfileClick={() => setActiveTab(AppTab.PROFILE)} 
        onLogoClick={() => setActiveTab(AppTab.HOME)} 
        onMessagesClick={() => { 
          setActiveChatId(null); 
          setActiveTab(AppTab.MESSAGES); 
        }} 
        onAddClick={() => setActiveTab(AppTab.CREATE_AD)} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-24 bg-gray-50/30">
        {renderContent()}
      </main>

      <Footer 
        activeTab={activeTab} 
        onTabChange={(tab) => {
          // Reset chat selection when navigating via footer unless clicking messages
          if (tab !== AppTab.MESSAGES) {
            setActiveChatId(null);
          }
          setActiveTab(tab);
        }} 
      />
    </div>
  );
};

export default App;
