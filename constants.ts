
import { FinancialData, UserProfile, Comment, Theme } from './types';

export const EMPTY_DATA: FinancialData = {
  fixedAssets: 0,
  currentAssets: 0,
  liquidAssets: 0,
  inventory: 0,
  equity: 0,
  longTermDebt: 0,
  shortTermDebt: 0,
  revenue: 0,
  costOfGoodsSold: 0,
  operatingExpenses: 0,
  interestExpenses: 0,
  taxExpenses: 0,
};

export const DEMO_DATA: FinancialData = {
  fixedAssets: 450,
  currentAssets: 200,
  liquidAssets: 50,
  inventory: 80,
  equity: 300,
  longTermDebt: 250,
  shortTermDebt: 100,
  revenue: 800,
  costOfGoodsSold: 450,
  operatingExpenses: 200,
  interestExpenses: 15,
  taxExpenses: 35,
};

export const USERS: UserProfile[] = [
  { name: 'Jan de Vries', role: 'Manager', color: 'bg-green-500' },
  { name: 'Piet Jansen', role: 'Controller', color: 'bg-blue-500' },
  { name: 'Anne Bakker', role: 'CFO', color: 'bg-purple-500' },
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: '1',
    ratioKey: 'currentRatio',
    author: 'Jan de Vries',
    text: 'Dit ziet er stabiel uit t.o.v. vorig kwartaal.',
    timestamp: new Date(Date.now() - 86400000),
    valueSnapshot: 1.8,
  }
];

export const THEMES: Theme[] = [
  {
    id: 'terra-cotta',
    name: 'Terra Cotta Landscape',
    colors: {
      highRisk: '#D66D6B',
      mediumRisk: '#F3B0A9',
      lowRisk: '#BDD7C6',
      primary: '#52939D',
      text: '#242F4D',
    }
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    colors: {
      highRisk: '#9A6C5A',
      mediumRisk: '#E4F46A',
      lowRisk: '#2E7B57',
      primary: '#2E7B57',
      text: '#14242E',
    }
  },
  {
    id: 'autumn-leaves',
    name: 'Autumn Leaves',
    colors: {
      highRisk: '#2E2421',
      mediumRisk: '#B49269',
      lowRisk: '#B1782F',
      primary: '#B1782F',
      text: '#8B8F92',
    }
  },
  {
    id: 'citrus-garden',
    name: 'Citrus Garden',
    colors: {
      highRisk: '#F8B24A',
      mediumRisk: '#FDD268',
      lowRisk: '#8FAB56',
      primary: '#4D7B41',
      text: '#242F4D',
      accents: ['#B5E2EA', '#82A179', '#4D7B41']
    }
  }
];

export const DEFAULT_APP_SETTINGS = {
  appName: 'Financiële Ratio Analyser',
  themeId: 'terra-cotta'
};
