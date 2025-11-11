
export interface Activity {
    titulo: string;
    faixa_etaria: string;
    passos: string[];
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export type QuizLevel = 'Fácil' | 'Médio' | 'Difícil';

export interface Quiz {
  level: QuizLevel;
  questions: Question[];
}

// Types for Editable Content
interface NavLink {
    href: string;
    label: string;
}

interface ButtonLink {
    label: string;
    href: string;
}

interface BenefitCardContent {
    title: string;
    description: string;
}

interface ResearchItemContent {
    title: string;
    content: string;
}

export interface Creator {
    name: string;
    role: string;
}

// Types for new Authors Page
export interface FittsAndPosnerStage {
    stage: string;
    focus: string;
    characteristics: string;
}

export interface GentileStage {
    stage: string;
    goal: string;
    focus: string;
}

export interface AuthorsPageContent {
    title: string;
    intro1: string;
    intro2: string;
    mainModelsTitle: string;
    fittsAndPosner: {
        title: string;
        stages: FittsAndPosnerStage[];
    };
    gentile: {
        title: string;
        stages: GentileStage[];
    };
    connection: {
        title: string;
        beginner: string;
        advanced: string;
    };
}

export interface MotorSkillClassification {
    title: string;
    description: string;
}

export interface MotorSkillDefinition {
    title: string;
    points: string[];
}

export interface PracticeVariabilityContent {
    title: string;
    introduction: string;
    importanceTitle: string;
    importancePoints: string[];
    structureTitle: string;
    structureIntro: string;
    blockedPractice: {
        title: string;
        description: string;
        advantage: string;
        disadvantage: string;
    };
    randomPractice: {
        title: string;
        description: string;
        advantage: string;
        disadvantage: string;
    };
    serialPractice: {
        title: string;
        description: string;
        advantage: string;
    };
}

export interface MotorCapacityContent {
    title: string;
    introduction: string;
    components: string;
}

export interface MotorSkillsContent {
    title: string;
    introduction: string;
    definition: MotorSkillDefinition;
    classificationsTitle: string;
    classifications: MotorSkillClassification[];
    practiceVariability: PracticeVariabilityContent;
    motorCapacity: MotorCapacityContent;
}

export interface SiteActivity {
    title: string;
    description: string;
}

export interface SiteActivitiesContent {
    title: string;
    introduction: string;
    activities: SiteActivity[];
}


export interface ContentData {
    header: {
        navLinks: NavLink[];
        panelButton: ButtonLink;
    };
    motorSkills: MotorSkillsContent;
    benefits: {
        title: string;
        cards: BenefitCardContent[];
    };
    video: {
        title: string;
        description: string;
        buttonText: string;
        youtubeUrl: string;
    };
    activities: {
        title: string;
        description: string;
        buttonText: string;
    };
    quiz: {
        title: string;
        description: string;
        playAgainButton: string;
        nextQuestionButton: string;
        viewResultButton: string;
    };
    research: {
        title: string;
        items: ResearchItemContent[];
    };
    adminPanel: {
        title: string;
        description: string;
        loginButton: string;
        saveButton: string;
    };
    creators: {
        title: string;
        people: Creator[];
    };
    footer: {
        tagline: string;
    };
    authorsPage: AuthorsPageContent;
    siteActivities: SiteActivitiesContent;
}