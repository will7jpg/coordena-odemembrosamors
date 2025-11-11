import React, { useState } from 'react';
import type { AuthorsPageContent } from '../types';
import { Editable } from '../components/Editable';

interface AuthorsPageProps {
    content: AuthorsPageContent;
    isEditing: boolean;
    onNavigateBack: () => void;
    onSimpleUpdate: (key: keyof Omit<AuthorsPageContent, 'fittsAndPosner' | 'gentile' | 'connection'>) => (newValue: string) => void;
    onNestedUpdate: (section: 'fittsAndPosner' | 'gentile' | 'connection', key: string) => (newValue: string) => void;
    onStageUpdate: (model: 'fittsAndPosner' | 'gentile', index: number, key: string) => (newValue: string) => void;
}

export const AuthorsPage: React.FC<AuthorsPageProps> = ({
    content,
    isEditing,
    onNavigateBack,
    onSimpleUpdate,
    onNestedUpdate,
    onStageUpdate,
}) => {
    const [activeTab, setActiveTab] = useState<'fitts' | 'gentile'>('fitts');
    const activeTabClasses = "bg-blue-500 text-white";
    const inactiveTabClasses = "bg-gray-200 text-gray-700 hover:bg-gray-300";

    return (
        <main className="bg-white min-h-screen">
            <div className="container mx-auto py-16 px-6 max-w-4xl">
                <button 
                    onClick={onNavigateBack}
                    className="mb-8 text-blue-500 hover:text-blue-700 font-semibold"
                >
                    &larr; Voltar para a página principal
                </button>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-center">
                    <Editable as="h1" isEditing={isEditing} value={content.title} onChange={onSimpleUpdate('title')} />
                </h1>
                <div className="text-center text-lg text-gray-600 space-y-2 mb-12">
                    <p>
                        <Editable as="p" isEditing={isEditing} value={content.intro1} onChange={onSimpleUpdate('intro1')} />
                    </p>
                    <p>
                        <Editable as="p" isEditing={isEditing} value={content.intro2} onChange={onSimpleUpdate('intro2')} />
                    </p>
                </div>

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-blue-500 mb-6">
                         <Editable as="h2" isEditing={isEditing} value={content.mainModelsTitle} onChange={onSimpleUpdate('mainModelsTitle')} />
                    </h2>
                    <div className="inline-flex rounded-lg shadow-md">
                        <button 
                            onClick={() => setActiveTab('fitts')}
                            className={`px-6 py-3 rounded-l-lg font-semibold transition-colors duration-200 ${activeTab === 'fitts' ? activeTabClasses : inactiveTabClasses}`}
                        >
                            Fitts e Posner (1967)
                        </button>
                        <button 
                            onClick={() => setActiveTab('gentile')}
                             className={`px-6 py-3 rounded-r-lg font-semibold transition-colors duration-200 ${activeTab === 'gentile' ? activeTabClasses : inactiveTabClasses}`}
                        >
                            Gentile (1972)
                        </button>
                    </div>
                </div>

                {activeTab === 'fitts' && (
                    <div className="bg-blue-50 p-6 rounded-lg">
                        <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                            <Editable as="h3" isEditing={isEditing} value={content.fittsAndPosner.title} onChange={onNestedUpdate('fittsAndPosner', 'title')} />
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-blue-200">
                                    <tr>
                                        <th className="p-3 font-bold uppercase text-blue-800 border border-blue-300">Estágio</th>
                                        <th className="p-3 font-bold uppercase text-blue-800 border border-blue-300">Foco do Aprendiz</th>
                                        <th className="p-3 font-bold uppercase text-blue-800 border border-blue-300">Características</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {content.fittsAndPosner.stages.map((item, index) => (
                                        <tr key={index} className="hover:bg-blue-100">
                                            <td className="p-3 font-semibold text-gray-800 border border-blue-200"><Editable as="span" isEditing={isEditing} value={item.stage} onChange={onStageUpdate('fittsAndPosner', index, 'stage')} /></td>
                                            <td className="p-3 text-gray-700 border border-blue-200"><Editable as="span" isEditing={isEditing} value={item.focus} onChange={onStageUpdate('fittsAndPosner', index, 'focus')} /></td>
                                            <td className="p-3 text-gray-700 border border-blue-200"><Editable as="span" isEditing={isEditing} value={item.characteristics} onChange={onStageUpdate('fittsAndPosner', index, 'characteristics')} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'gentile' && (
                     <div className="bg-green-50 p-6 rounded-lg">
                        <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                            <Editable as="h3" isEditing={isEditing} value={content.gentile.title} onChange={onNestedUpdate('gentile', 'title')} />
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-green-200">
                                    <tr>
                                        <th className="p-3 font-bold uppercase text-green-800 border border-green-300">Estágio</th>
                                        <th className="p-3 font-bold uppercase text-green-800 border border-green-300">Meta do Aprendiz</th>
                                        <th className="p-3 font-bold uppercase text-green-800 border border-green-300">Foco (Aplica-se ao 2º Estágio)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {content.gentile.stages.map((item, index) => (
                                        <tr key={index} className="hover:bg-green-100">
                                            <td className="p-3 font-semibold text-gray-800 border border-green-200"><Editable as="span" isEditing={isEditing} value={item.stage} onChange={onStageUpdate('gentile', index, 'stage')} /></td>
                                            <td className="p-3 text-gray-700 border border-green-200"><Editable as="span" isEditing={isEditing} value={item.goal} onChange={onStageUpdate('gentile', index, 'goal')} /></td>
                                            <td className="p-3 text-gray-700 border border-green-200"><Editable as="span" isEditing={isEditing} value={item.focus} onChange={onStageUpdate('gentile', index, 'focus')} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
                
                <div className="mt-12 bg-gray-100 p-6 rounded-lg">
                    <h3 className="text-2xl font-bold text-gray-700 mb-4">
                        <Editable as="h3" isEditing={isEditing} value={content.connection.title} onChange={onNestedUpdate('connection', 'title')} />
                    </h3>
                    <div className="space-y-3 text-gray-600">
                        <p>
                            <Editable as="p" isEditing={isEditing} value={content.connection.beginner} onChange={onNestedUpdate('connection', 'beginner')} />
                        </p>
                        <p>
                            <Editable as="p" isEditing={isEditing} value={content.connection.advanced} onChange={onNestedUpdate('connection', 'advanced')} />
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
};
