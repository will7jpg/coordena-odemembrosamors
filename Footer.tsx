import React from 'react';
import { Logo } from './Logo';
import { TwitterIcon, InstagramIcon, FacebookIcon } from './Icons';
import { Editable } from './Editable';

interface FooterProps {
    tagline: string;
    isEditing: boolean;
    onTaglineChange: (value: string) => void;
    onNavigate: (selector: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ tagline, isEditing, onTaglineChange, onNavigate }) => {
    const year = new Date().getFullYear();

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href.startsWith('#')) {
            e.preventDefault();
            onNavigate(href);
        }
    };

    return (
        <footer className="bg-gray-800 text-white">
            <div className="container mx-auto py-12 px-8">
                <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <div className="mb-6 md:mb-0">
                        <div className="flex items-center justify-center md:justify-start mb-2">
                             <Logo width={30} height={30} color="white" />
                            <span className="font-bold text-2xl ml-3">Coordenação de Membros</span>
                        </div>
                        <p className="text-gray-400">
                            <Editable as="p" isEditing={isEditing} value={tagline} onChange={onTaglineChange} />
                        </p>
                    </div>
                    <div className="flex space-x-6">
                        <span aria-label="Twitter" className="text-gray-400 transition-colors duration-300"><TwitterIcon className="h-6 w-6" /></span>
                        <span aria-label="Instagram" className="text-gray-400 transition-colors duration-300"><InstagramIcon className="h-6 w-6" /></span>
                        <span aria-label="Facebook" className="text-gray-400 transition-colors duration-300"><FacebookIcon className="h-6 w-6" /></span>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-500 text-sm">
                    <div className="mb-4">
                        <a 
                            href="#estagios" 
                            onClick={(e) => handleLinkClick(e, '#estagios')}
                            className="text-gray-400 hover:text-white transition-colors duration-300"
                        >
                            Estágios da Aprendizagem Motora
                        </a>
                    </div>
                    <p>&copy; {year} Coordenação de Membros. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};