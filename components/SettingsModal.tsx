
import React from 'react';
import { Theme } from '../types';
import { THEMES } from '../constants';
import { X, Check } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: Theme;
  appName: string;
  onThemeChange: (theme: Theme) => void;
  onAppNameChange: (name: string) => void;
}

export const SettingsModal: React.FC<Props> = ({ 
  isOpen, 
  onClose, 
  currentTheme, 
  appName, 
  onThemeChange, 
  onAppNameChange 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-slate-800">Instellingen</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* App Name Setting */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Naam Applicatie
            </label>
            <input
              type="text"
              value={appName}
              onChange={(e) => onAppNameChange(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent text-slate-800"
              placeholder="Bijv. Financiële Ratio Analyser"
            />
          </div>

          {/* Theme Setting */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-3">
              Kleurthema
            </label>
            <div className="grid grid-cols-1 gap-3">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => onThemeChange(theme)}
                  className={`relative flex items-center p-3 rounded-lg border-2 transition-all ${
                    currentTheme.id === theme.id 
                      ? 'border-slate-800 bg-slate-50' 
                      : 'border-transparent bg-white hover:bg-slate-50 border-slate-100'
                  }`}
                >
                  <div className="flex space-x-1.5 mr-4">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }}></div>
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.highRisk }}></div>
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.lowRisk }}></div>
                  </div>
                  <span className="text-sm font-medium text-slate-700">{theme.name}</span>
                  {currentTheme.id === theme.id && (
                    <Check className="h-4 w-4 ml-auto text-slate-800" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded hover:bg-slate-900 transition-colors"
          >
            Klaar
          </button>
        </div>
      </div>
    </div>
  );
};
