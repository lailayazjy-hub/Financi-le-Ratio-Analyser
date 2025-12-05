
import React, { useState, useEffect } from 'react';
import { Clock, Calendar, User, ChevronDown, Settings } from 'lucide-react';
import { UserProfile } from '../types';
import { USERS } from '../constants';
import { Logo } from './Logo';

interface Props {
  currentUser: UserProfile;
  appName: string;
  onUserSwitch: (user: UserProfile) => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<Props> = ({ currentUser, appName, onUserSwitch, onOpenSettings }) => {
  const [date, setDate] = useState(new Date());
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = date.toLocaleDateString('nl-NL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const formattedTime = date.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-1 rounded bg-white/5">
            <Logo className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">{appName}</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">Geautomatiseerde Analyse</p>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-sm text-slate-300">
          <div className="hidden md:flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-slate-500" />
            <span>{formattedDate}</span>
          </div>
          <div className="hidden md:flex items-center space-x-2 min-w-[80px]">
            <Clock className="h-4 w-4 text-slate-500" />
            <span>{formattedTime}</span>
          </div>
          
          {/* Settings Button */}
          <button 
             onClick={onOpenSettings}
             className="p-1.5 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
             title="Instellingen"
          >
            <Settings className="h-5 w-5" />
          </button>
          
          {/* User Selector */}
          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 hover:bg-slate-700 transition-colors focus:outline-none"
            >
              <div className={`h-2 w-2 rounded-full ${currentUser.color}`}></div>
              <User className="h-4 w-4 text-slate-400" />
              <div className="flex flex-col items-start leading-none">
                 <span className="font-medium text-slate-200 text-xs">{currentUser.name}</span>
                 <span className="text-[9px] text-slate-500">{currentUser.role}</span>
              </div>
              <ChevronDown className="h-3 w-3 text-slate-500 ml-1" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 border border-slate-200 z-50 animate-in fade-in slide-in-from-top-1">
                {USERS.map((user) => (
                  <button
                    key={user.name}
                    onClick={() => {
                      onUserSwitch(user);
                      setShowUserMenu(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 ${user.name === currentUser.name ? 'font-bold bg-slate-50' : ''}`}
                  >
                    <div className="flex items-center">
                       <div className={`h-2 w-2 rounded-full mr-2 ${user.color}`}></div>
                       {user.name}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
