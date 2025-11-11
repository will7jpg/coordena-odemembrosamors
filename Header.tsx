
import React, { useState } from 'react';
import { Logo } from './Logo';
import { Editable } from './Editable';

interface NavLinkData {
    href: string;
    label: string;
}

interface PanelButtonData {
    label: string;
    href: string;
}

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children, onClick }) => (
    <a 
        href={href} 
        onClick={onClick}
        className="block md:inline-block mt-4 md:mt-0 text-blue-900 hover:text-orange-500 transition-colors duration-300 py-2 md:py-0 px-4 md:px-0"
    >
        {children}
    </a>
);

interface HeaderProps {
    navLinks: NavLinkData[];
    panelButton: PanelButtonData;
    isEditing: boolean;
    onNavLinkChange: (index: number, key: 'label' | 'href', value: string) => void;
    onPanelButtonChange: (key: 'label' | 'href', value: string) => void;
    onNavigate: (selector: string) => void;
    onOpenAdminModal: () => void;
}


export const Header: React.FC<HeaderProps> = ({ navLinks, panelButton, isEditing, onNavLinkChange, onPanelButtonChange, onNavigate, onOpenAdminModal }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    const closeMenu = () => setIsOpen(false);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith('#')) {
            e.preventDefault();
            onNavigate(href);
        }
        closeMenu();
    };

    const PanelButton: React.FC<{ className?: string }> = ({ className = '' }) => (
        <div className={`relative group ${className}`}>
            <a href={panelButton.href} onClick={(e) => { e.preventDefault(); onOpenAdminModal(); closeMenu(); }} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-full text-sm hover:bg-blue-600 transition-colors duration-300">
                <Editable as="span" isEditing={isEditing} value={panelButton.label} onChange={(val) => onPanelButtonChange('label', val)} />
            </a>
            {isEditing && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-max z-10">
                    <label className="text-xs text-white bg-black/70 p-1 rounded flex items-center whitespace-nowrap">
                        Link:
                        <input
                            type="text"
                            value={panelButton.href}
                            onChange={(e) => onPanelButtonChange('href', e.target.value)}
                            className="text-black text-sm ml-1 p-1 rounded w-32 border border-blue-400"
                            onClick={(e) => e.preventDefault()}
                        />
                    </label>
                </div>
            )}
        </div>
    );
    
    const renderNavLinks = (isMobile = false) => navLinks.map((link, index) => (
        <div className="relative group" key={index}>
            <NavLink href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                <Editable as="span" isEditing={isEditing} value={link.label} onChange={(value) => onNavLinkChange(index, 'label', value)} />
            </NavLink>
            {isEditing && (
                <div 
                    className={isMobile 
                        ? "mt-1" 
                        : "absolute top-full left-1/2 -translate-x-1/2 mt-1 w-max z-10 hidden group-hover:block"}
                >
                    <label className="text-xs text-gray-800 bg-white/70 p-1 rounded flex items-center whitespace-nowrap">
                        Link:
                        <input
                            type="text"
                            value={link.href}
                            onChange={(e) => onNavLinkChange(index, 'href', e.target.value)}
                            className="text-black text-sm ml-1 p-1 rounded w-32 border border-blue-400"
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                        />
                    </label>
                </div>
            )}
        </div>
    ));

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <a href="#inicio" onClick={(e) => handleNavClick(e, '#inicio')} className="flex items-center" aria-label="Coordenação de Membros - Início">
                    <Logo width={40} height={40}/>
                    <span className="font-bold text-xl ml-2 text-blue-900 hidden sm:block">Coordenação de Membros</span>
                </a>
                <nav className="hidden md:flex space-x-4 items-center font-semibold">
                    {renderNavLinks()}
                    <PanelButton />
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-blue-900 focus:outline-none">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                        </svg>
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden bg-white shadow-lg">
                    <nav className="px-6 pt-2 pb-4 flex flex-col items-center font-semibold">
                        {renderNavLinks(true)}
                        <PanelButton className="mt-4" />
                    </nav>
                </div>
            )}
        </header>
    );
};