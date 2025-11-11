
import React from 'react';
import type { MotorSkillsContent, MotorCapacityContent } from '../types';
import { Editable } from './Editable';
import { MuscleIcon, SequenceIcon, EnvironmentIcon, FootstepsIcon, CheckIcon, BrainIcon } from './Icons';

interface MotorSkillsSectionProps {
    content: MotorSkillsContent;
    isEditing: boolean;
    onSimpleUpdate: (value: string) => void;
    onNestedUpdate: (key: 'introduction' | 'classificationsTitle') => (value: string) => void;
    onClassificationUpdate: (index: number, key: 'title' | 'description') => (value: string) => void;
    onDefinitionUpdate: (key: 'title' | number) => (value: string) => void;
    onPracticeUpdate: (key: string) => (value: string) => void;
    onPracticePointsUpdate: (index: number) => (value: string) => void;
    onPracticeTypeUpdate: (type: 'blockedPractice' | 'randomPractice' | 'serialPractice', key: string) => (value: string) => void;
}

const icons = [
    <MuscleIcon className="h-8 w-8 text-blue-500" />,
    <SequenceIcon className="h-8 w-8 text-blue-500" />,
    <EnvironmentIcon className="h-8 w-8 text-blue-500" />,
    <FootstepsIcon className="h-8 w-8 text-blue-500" />
];

const ClassificationCard: React.FC<{ 
    icon: React.ReactNode; 
    title: string; 
    description: string;
    isEditing: boolean;
    onTitleChange: (value: string) => void;
    onDescriptionChange: (value: string) => void;
    isRawHtml?: boolean;
}> = ({ icon, title, description, isEditing, onTitleChange, onDescriptionChange, isRawHtml = false }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col h-full">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mx-auto mb-4 flex-shrink-0">
            {icon}
        </div>
        <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">
            <Editable as="span" isEditing={isEditing} value={title} onChange={onTitleChange} />
        </h4>
        <div className="text-gray-600 flex-grow">
             <Editable 
                as="div" 
                isEditing={isEditing} 
                value={description} 
                onChange={onDescriptionChange} 
                isTextArea 
                isRawHtml={isRawHtml} 
            />
        </div>
    </div>
);

const PracticeStructureCard: React.FC<{
    title: string;
    description: string;
    advantage: string;
    disadvantage?: string;
    isEditing: boolean;
    onTitleChange: (v: string) => void;
    onDescriptionChange: (v: string) => void;
    onAdvantageChange: (v: string) => void;
    onDisadvantageChange?: (v: string) => void;
    color: 'yellow' | 'purple' | 'red';
}> = ({ title, description, advantage, disadvantage, isEditing, onTitleChange, onDescriptionChange, onAdvantageChange, onDisadvantageChange, color }) => {
    const colors = {
        yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800' },
        purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800' },
        red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800' },
    };
    const selectedColor = colors[color];
    
    return (
        <div className={`p-6 rounded-lg shadow-md flex flex-col h-full border-t-4 ${selectedColor.border} ${selectedColor.bg}`}>
            <h5 className="text-xl font-bold text-gray-800 mb-3">
                <Editable as="h5" isEditing={isEditing} value={title} onChange={onTitleChange} />
            </h5>
            <p className="text-gray-600 mb-4">
                 <Editable as="p" isEditing={isEditing} value={description} onChange={onDescriptionChange} isTextArea/>
            </p>
            <div className="mt-auto space-y-3 text-sm">
                <div className="bg-green-100 p-3 rounded border border-green-200 text-green-800">
                    <Editable as="div" isEditing={isEditing} value={advantage} onChange={onAdvantageChange} isTextArea isRawHtml />
                </div>
                {disadvantage && onDisadvantageChange && (
                     <div className="bg-red-100 p-3 rounded border border-red-200 text-red-800">
                        <Editable as="div" isEditing={isEditing} value={disadvantage} onChange={onDisadvantageChange} isTextArea isRawHtml />
                    </div>
                )}
            </div>
        </div>
    );
}

export const MotorSkillsSection: React.FC<MotorSkillsSectionProps> = ({
    content,
    isEditing,
    onSimpleUpdate,
    onNestedUpdate,
    onClassificationUpdate,
    onDefinitionUpdate,
    onPracticeUpdate,
    onPracticePointsUpdate,
    onPracticeTypeUpdate,
}) => {
    const { classifications, definition, practiceVariability } = content;
    return (
        <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-blue-500 mb-6">
                <Editable as="h2" isEditing={isEditing} value={content.title} onChange={onSimpleUpdate} />
            </h2>
            <p className="text-lg text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
                <Editable as="p" isEditing={isEditing} value={content.introduction} onChange={onNestedUpdate('introduction')} isTextArea isRawHtml/>
            </p>

            <div className="max-w-2xl mx-auto mb-16 bg-white p-8 rounded-xl shadow-lg border-2 border-yellow-200 text-left">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    <Editable as="h3" isEditing={isEditing} value={definition.title} onChange={onDefinitionUpdate('title')} />
                </h3>
                <ul className="space-y-4">
                    {definition.points.map((point, index) => (
                        <li key={index} className="flex items-start">
                            <CheckIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-700 text-lg">
                                <Editable as="span" isEditing={isEditing} value={point} onChange={onDefinitionUpdate(index)} />
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            <h3 className="text-3xl font-bold text-gray-700 mb-10">
                <Editable as="h3" isEditing={isEditing} value={content.classificationsTitle} onChange={onNestedUpdate('classificationsTitle')} />
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
                <ClassificationCard 
                    icon={icons[0]}
                    title={classifications[0].title}
                    description={classifications[0].description}
                    isEditing={isEditing}
                    onTitleChange={onClassificationUpdate(0, 'title')}
                    onDescriptionChange={onClassificationUpdate(0, 'description')}
                    isRawHtml
                />
                <ClassificationCard 
                    icon={icons[2]}
                    title={classifications[1].title}
                    description={classifications[1].description}
                    isEditing={isEditing}
                    onTitleChange={onClassificationUpdate(1, 'title')}
                    onDescriptionChange={onClassificationUpdate(1, 'description')}
                    isRawHtml
                />
                <div className="md:col-span-2">
                    <ClassificationCard 
                        icon={icons[1]}
                        title={classifications[2].title}
                        description={classifications[2].description}
                        isEditing={isEditing}
                        onTitleChange={onClassificationUpdate(2, 'title')}
                        onDescriptionChange={onClassificationUpdate(2, 'description')}
                        isRawHtml
                    />
                </div>
                <div className="md:col-span-2">
                     <ClassificationCard 
                        icon={icons[3]}
                        title={classifications[3].title}
                        description={classifications[3].description}
                        isEditing={isEditing}
                        onTitleChange={onClassificationUpdate(3, 'title')}
                        onDescriptionChange={onClassificationUpdate(3, 'description')}
                        isRawHtml
                    />
                </div>
            </div>
            
            <div className="mt-20 pt-16 border-t-2 border-blue-200 border-dashed">
                <h3 className="text-3xl font-bold text-gray-700 mb-4">
                    <Editable as="h3" isEditing={isEditing} value={practiceVariability.title} onChange={onPracticeUpdate('title')} />
                </h3>
                <p className="text-lg text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
                     <Editable as="p" isEditing={isEditing} value={practiceVariability.introduction} onChange={onPracticeUpdate('introduction')} isTextArea isRawHtml />
                </p>

                 <div className="max-w-2xl mx-auto mb-16 bg-white p-8 rounded-xl shadow-lg border-2 border-green-200 text-left">
                    <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                        <Editable as="h4" isEditing={isEditing} value={practiceVariability.importanceTitle} onChange={onPracticeUpdate('importanceTitle')} />
                    </h4>
                    <ul className="space-y-4">
                        {practiceVariability.importancePoints.map((point, index) => (
                            <li key={index} className="flex items-start">
                                <BrainIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span className="text-gray-700 text-lg">
                                    <Editable as="span" isEditing={isEditing} value={point} onChange={onPracticePointsUpdate(index)} />
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <h3 className="text-3xl font-bold text-gray-700 mb-4">
                    <Editable as="h3" isEditing={isEditing} value={practiceVariability.structureTitle} onChange={onPracticeUpdate('structureTitle')} />
                </h3>
                 <p className="text-lg text-gray-600 mb-10 max-w-4xl mx-auto">
                    <Editable as="p" isEditing={isEditing} value={practiceVariability.structureIntro} onChange={onPracticeUpdate('structureIntro')} isTextArea />
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
                    <PracticeStructureCard
                        title={practiceVariability.blockedPractice.title}
                        description={practiceVariability.blockedPractice.description}
                        advantage={practiceVariability.blockedPractice.advantage}
                        disadvantage={practiceVariability.blockedPractice.disadvantage}
                        isEditing={isEditing}
                        onTitleChange={onPracticeTypeUpdate('blockedPractice', 'title')}
                        onDescriptionChange={onPracticeTypeUpdate('blockedPractice', 'description')}
                        onAdvantageChange={onPracticeTypeUpdate('blockedPractice', 'advantage')}
                        onDisadvantageChange={onPracticeTypeUpdate('blockedPractice', 'disadvantage')}
                        color="yellow"
                    />
                     <PracticeStructureCard
                        title={practiceVariability.randomPractice.title}
                        description={practiceVariability.randomPractice.description}
                        advantage={practiceVariability.randomPractice.advantage}
                        disadvantage={practiceVariability.randomPractice.disadvantage}
                        isEditing={isEditing}
                        onTitleChange={onPracticeTypeUpdate('randomPractice', 'title')}
                        onDescriptionChange={onPracticeTypeUpdate('randomPractice', 'description')}
                        onAdvantageChange={onPracticeTypeUpdate('randomPractice', 'advantage')}
                        onDisadvantageChange={onPracticeTypeUpdate('randomPractice', 'disadvantage')}
                        color="purple"
                    />
                    <PracticeStructureCard
                        title={practiceVariability.serialPractice.title}
                        description={practiceVariability.serialPractice.description}
                        advantage={practiceVariability.serialPractice.advantage}
                        isEditing={isEditing}
                        onTitleChange={onPracticeTypeUpdate('serialPractice', 'title')}
                        onDescriptionChange={onPracticeTypeUpdate('serialPractice', 'description')}
                        onAdvantageChange={onPracticeTypeUpdate('serialPractice', 'advantage')}
                        color="red"
                    />
                </div>
            </div>
        </div>
    );
};