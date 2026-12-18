import React from 'react';
import { Link } from 'react-router-dom';

export interface AboutProps {}

const About: React.FC<AboutProps> = (props) => {
    return (
        <div className="site-page-content">
            <h1 style={{ marginLeft: -16 }}>Welcome</h1>
            <h3>I'm Kritin Panda</h3>
            <p style={{ marginTop: 8, fontStyle: 'italic' }}>
                Can’t binary search an unsorted life.
            </p>
            <br />
            <div className="text-block">
                <p>
                    Hey, I'm Kritin — a CSE student, tech enthusiast, and
                    builder of things that probably started as crazy ideas. I'm
                    into AI, ML, and cloud tech, breaking things, experimenting,
                    and turning wild concepts into reality. Always curious.
                    Always building. Never settling.
                </p>
                <br />
                <p>
                    Check out what I've been building on my{' '}
                    <Link to="/projects">Projects</Link> page, or reach out via
                    the <Link to="/contact">contact form</Link> or shoot me an
                    email at{' '}
                    <a href="mailto:kritin.panda@gmail.com">
                        kritin.panda@gmail.com
                    </a>
                    .
                </p>
            </div>
        </div>
    );
};

export default About;
