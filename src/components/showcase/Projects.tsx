import React from 'react';
import software from '../../assets/pictures/projects/software.gif';

export interface ProjectsProps {}

interface ProjectBoxProps {
    icon: string;
    title: string;
    subtitle: string;
    href: string;
    iconStyle: React.CSSProperties;
}

const ProjectBox: React.FC<ProjectBoxProps> = ({
    icon,
    title,
    subtitle,
    href,
    iconStyle,
}) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none', color: 'inherit', width: '100%' }}
        >
            <div className="big-button-container" style={styles.projectLink}>
                <div style={styles.projectLinkLeft}>
                    <img
                        src={icon}
                        style={Object.assign(
                            {},
                            styles.projectLinkImage,
                            iconStyle
                        )}
                        alt=""
                    />
                    <div style={styles.projectText}>
                        <h1 style={{ fontSize: 36 }}>{title}</h1>
                        <h3>{subtitle}</h3>
                    </div>
                </div>
                <div style={styles.projectLinkRight}></div>
            </div>
        </a>
    );
};

const Projects: React.FC<ProjectsProps> = (props) => {
    return (
        <div className="site-page-content">
            <h1>Projects</h1>
            <h3>Built by Kritin</h3>
            <br />
            <p>
                Click on any project below to open the live deployment in a new
                tab.
            </p>
            <br />
            <div style={styles.projectLinksContainer}>
                <ProjectBox
                    icon={software}
                    iconStyle={styles.computerIcon}
                    title="DPS ERP Portal"
                    subtitle="dps-damanjodi-erp.vercel.app"
                    href="https://dps-damanjodi-erp.vercel.app/"
                />
                <ProjectBox
                    icon={software}
                    iconStyle={styles.computerIcon}
                    title="Aegis Churn AI"
                    subtitle="aegis-churn-ai.vercel.app"
                    href="https://aegis-churn-ai.vercel.app/"
                />
                <ProjectBox
                    icon={software}
                    iconStyle={styles.computerIcon}
                    title="Drop Space AI"
                    subtitle="dropspace-ai.onrender.com"
                    href="https://dropspace-ai.onrender.com/"
                />
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    projectLinksContainer: {
        flexDirection: 'column',
        width: '100%',
        display: 'flex',
        flex: 1,
    },
    projectLink: {
        marginBottom: 24,
        cursor: 'pointer',
        width: '100%',
        boxSizing: 'border-box',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    projectText: {
        justifyContent: 'center',
        flexDirection: 'column',
    },
    projectLinkImage: {
        width: 48,
        marginRight: 38,
    },
    projectLinkLeft: {
        marginLeft: 16,
        alignItems: 'center',
    },
    computerIcon: {
        width: 56,
        height: 56,
    },
};

export default Projects;
