import React, { useState } from 'react';
import type { SiteActivitiesContent } from '../types';
import { Editable } from './Editable';
import { ChevronDownIcon } from './Icons';

interface SiteActivitiesSectionProps {
    content: SiteActivitiesContent;
    isEditing: boolean;
    onSimpleUpdate: (key: 'title' | 'introduction') => (value: string) => void;
    onActivityUpdate: (index: number, key: 'title' | 'description') => (value: string) => void;
}

export const SiteActivitiesSection: React.FC<SiteActivitiesSectionProps> = ({ content, isEditing, onSimpleUpdate, onActivityUpdate }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleActivity = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
                <Editable as="h2" isEditing={isEditing} value={content.title} onChange={onSimpleUpdate('title')} />
            </h2>
            <div className="text-center text-lg text-gray-600 mb-12">
                 <Editable as="p" isEditing={isEditing} value={content.introduction} onChange={onSimpleUpdate('introduction')} isTextArea />
            </div>
            <div className="space-y-4">
                {content.activities.map((activity, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                        <button
                            onClick={() => toggleActivity(index)}
                            className="w-full text-left p-5 bg-gray-50 hover:bg-gray-100 flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                            aria-expanded={openIndex === index}
                            aria-controls={`activity-content-${index}`}
                        >
                            <span className="font-semibold text-lg text-blue-700">
                                <Editable as="span" isEditing={isEditing} value={activity.title} onChange={onActivityUpdate(index, 'title')} />
                            </span>
                            <ChevronDownIcon className={`h-6 w-6 text-gray-500 transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
                        </button>
                        <div
                            id={`activity-content-${index}`}
                            className={`transition-all duration-500 ease-in-out grid ${openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                        >
                            <div className="overflow-hidden">
                                <div className="p-6 bg-white border-t border-gray-200">
                                    <div className="text-gray-700 leading-relaxed">
                                        <Editable as="div" isEditing={isEditing} value={activity.description} onChange={onActivityUpdate(index, 'description')} isTextArea />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
