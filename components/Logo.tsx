
import React from 'react';

interface Props {
  className?: string;
  style?: React.CSSProperties;
}

export const Logo: React.FC<Props> = ({ className, style }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Light Gray Circle Background */}
      <circle cx="50" cy="50" r="45" fill="#F7F7F7" />
      
      {/* Tree Trunk (Watercolor style) */}
      <path 
        d="M20 100V20C20 15 25 10 30 15C35 20 25 30 30 40C35 50 28 60 32 70C36 80 25 90 30 100H20Z" 
        fill="#A0A0A0" 
        fillOpacity="0.4"
      />
      
      {/* Woodpecker Body */}
      <g transform="translate(30, 30) scale(0.6)">
        {/* Tail/Wings - Dark */}
        <path d="M20 40 L5 70 L25 65 Z" fill="#2C2C2C" />
        <path d="M20 40 C35 40 40 55 35 70 C30 65 25 60 20 40" fill="#1a1a1a" />
        
        {/* White Breast */}
        <path d="M20 40 C10 40 5 30 10 20 C15 25 25 35 20 40" fill="#FFFFFF" />
        
        {/* Head Black/White */}
        <circle cx="15" cy="15" r="10" fill="#1a1a1a" />
        <path d="M15 15 L25 15 L15 5 Z" fill="#FFFFFF" />
        
        {/* Red Spot behind eye */}
        <circle cx="12" cy="12" r="3" fill="#D62828" />
        
        {/* Beak */}
        <path d="M5 15 L-5 18 L5 21 Z" fill="#4a4a4a" />
      </g>
    </svg>
  );
};
