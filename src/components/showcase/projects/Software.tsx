import React from 'react';

export interface SoftwareProjectsProps {}

const PROJECTS = [
    {
        title: 'DPS ERP Portal',
        url: 'https://dps-damanjodi-erp.vercel.app/',
        label: 'dps-damanjodi-erp.vercel.app',
    },
    {
        title: 'Aegis Churn AI',
        url: 'https://aegis-churn-ai.vercel.app/',
        label: 'aegis-churn-ai.vercel.app',
    },
    {
        title: 'Drop Space AI',
        url: 'https://dropspace-ai.onrender.com/',
        label: 'dropspace-ai.onrender.com',
    },
];

const SoftwareProjects: React.FC<SoftwareProjectsProps> = (props) => {
    return (
        <div className="site-page-content">
            <h1>Software</h1>
            <h3>Projects</h3>
            <br />
            <p>Below are some of the projects I have built.</p>
            <br />
            {PROJECTS.map((project) => (
                <div className="text-block" key={project.url}>
                    <h2>{project.title}</h2>
                    <br />
                    <h3>Links:</h3>
                    <ul>
                        <li>
                            <a
                                rel="noreferrer"
                                target="_blank"
                                href={project.url}
                            >
                                <p>
                                    <b>[Live Site]</b> - {project.label}
                                </p>
                            </a>
                        </li>
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default SoftwareProjects;
