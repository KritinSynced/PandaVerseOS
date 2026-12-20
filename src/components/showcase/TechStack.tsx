import React from 'react';

export interface TechStackProps {}

interface TechCategory {
    title: string;
    items: string[];
}

const TECH_CATEGORIES: TechCategory[] = [
    {
        title: 'Programming Languages',
        items: ['Java', 'C', 'C++', 'Python'],
    },
    {
        title: 'Web & Frontend',
        items: [
            'HTML',
            'CSS',
            'JavaScript',
            'React (TypeScript)',
            'Tailwind CSS',
            'CSS Variables',
        ],
    },
    {
        title: 'Backend & Frameworks',
        items: ['Flask', 'FastAPI', 'SQLAlchemy ORM', 'APScheduler'],
    },
    {
        title: 'AI / ML',
        items: ['Scikit-Learn', 'Random Forest Classifier'],
    },
    {
        title: 'Databases & Storage',
        items: ['MySQL', 'SQLite', 'LocalStorage'],
    },
    {
        title: 'Tools & Platforms',
        items: ['Git', 'GitHub', 'Docker'],
    },
    {
        title: 'Core Concepts',
        items: ['Data Structures & Algorithms', 'OOP', 'DBMS Fundamentals'],
    },
    {
        title: 'Soft Skills',
        items: [
            'Problem Solving',
            'Analytical Thinking',
            'Quick Learner',
            'Adaptability',
        ],
    },
];

const TechStack: React.FC<TechStackProps> = () => {
    return (
        <div className="site-page-content">
            <h1>Tech Stack</h1>
            <h3>Languages, Tools & Core Skills</h3>
            <br />
            <div className="text-block" style={{ marginBottom: 16 }}>
                <p>
                    Here are the languages, frameworks, databases, and tools I
                    work with across my projects and coursework.
                </p>
            </div>
            <div style={styles.grid}>
                {TECH_CATEGORIES.map((category) => (
                    <div key={category.title} style={styles.card}>
                        <div style={styles.cardHeader}>
                            <h4 style={styles.cardTitle}>{category.title}</h4>
                        </div>
                        <div style={styles.tags}>
                            {category.items.map((item) => (
                                <span key={item} style={styles.tag}>
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    grid: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        width: '100%',
        paddingBottom: 32,
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        flex: '1 1 260px',
        minWidth: 240,
        boxSizing: 'border-box',
        backgroundColor: '#d9d9d9',
        boxShadow: 'var(--border-raised-outer), var(--border-raised-inner)',
        padding: 4,
    },
    cardHeader: {
        backgroundColor: '#0000a3',
        padding: '6px 10px',
        marginBottom: 8,
    },
    cardTitle: {
        color: '#ffffff',
        fontFamily: 'MillenniumBold, Times New Roman, serif',
        fontSize: 16,
        letterSpacing: 0.5,
    },
    tags: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        padding: '4px 8px 10px 8px',
    },
    tag: {
        display: 'inline-block',
        backgroundColor: '#f2f2f2',
        boxShadow: 'var(--border-raised-outer), var(--border-raised-inner)',
        padding: '4px 10px',
        fontFamily: 'Millennium, Times New Roman, serif',
        fontSize: 15,
        color: '#000000',
    },
};

export default TechStack;
