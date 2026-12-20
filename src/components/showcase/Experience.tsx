import React from 'react';

export interface ExperienceProps {}

const Experience: React.FC<ExperienceProps> = () => {
    return (
        <div className="site-page-content">
            <h1>Experience</h1>
            <h3>Internships & Practical Work</h3>
            <br />
            <div style={styles.headerContainer}>
                <div style={styles.header}>
                    <div style={styles.headerRow}>
                        <h1 style={styles.companyName}>NALCO</h1>
                        <b>
                            <p style={styles.duration}>1-Month Internship</p>
                        </b>
                    </div>
                    <h4 style={styles.fullForm}>
                        National Aluminium Company Limited
                    </h4>
                    <div style={styles.roleRow}>
                        <h3>Software Developer Intern</h3>
                        <b>
                            <p>June '26 – July '26</p>
                        </b>
                    </div>
                </div>
            </div>
            <div className="text-block">
                <p>
                    Completed a 1-month software development internship at
                    National Aluminium Company Limited (NALCO), where I designed
                    and developed a full-featured ERP platform application to
                    streamline day-to-day administrative and operational
                    workflows.
                </p>
                <br />
                <ul>
                    <li>
                        <p>
                            Developed an end-to-end ERP platform application
                            with structured modules for managing records,
                            operations, and internal reporting in one unified
                            interface.
                        </p>
                    </li>
                    <li>
                        <p>
                            Built responsive, user-friendly dashboards and form
                            workflows to simplify data entry, tracking, and
                            quick access to information for different users.
                        </p>
                    </li>
                    <li>
                        <p>
                            Implemented structured backend logic and database
                            schemas to support reliable CRUD operations, data
                            validation, and consistent record storage.
                        </p>
                    </li>
                    <li>
                        <p>
                            Collaborated on requirements gathering, testing, and
                            debugging throughout the development cycle to
                            deliver a clean and functional deployment within the
                            internship timeline.
                        </p>
                    </li>
                </ul>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    header: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
    },
    headerContainer: {
        alignItems: 'flex-end',
        width: '100%',
        justifyContent: 'center',
        borderBottom: '2px solid #000000',
        paddingBottom: 12,
    },
    headerRow: {
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        flexWrap: 'wrap',
    },
    roleRow: {
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        flexWrap: 'wrap',
        marginTop: 8,
    },
    companyName: {
        fontSize: 48,
        lineHeight: 1,
    },
    fullForm: {
        marginTop: 4,
        color: '#333333',
    },
    duration: {
        fontSize: 16,
    },
};

export default Experience;
