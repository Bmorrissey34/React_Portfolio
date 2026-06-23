import React from 'react';
import me from '../assets/images/me.jpg';
import mountain from '../assets/images/MountainTop.jpg';
import styles from './About.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

export default function About() {
  const skills = ['React', 'JavaScript', 'Python', 'Java', 'Node.js', 'Express', 'GraphQL', 'CSS'];

  return (
    <section className={styles.aboutMe}>
      <div className={styles.hero}>
        <div className={styles.profileCard}>
          <img className={styles.myPic} src={me} alt="Brendan Morrissey" />
          <div>
            <p className={styles.eyebrow}>Developer portfolio</p>
            <h1>Hi, I am Brendan Morrissey.</h1>
            <p>
              I build practical web applications with clean interfaces, useful data flows,
              and a steady focus on learning better tools.
            </p>
          </div>
        </div>
        <img className={styles.jumbotron} src={mountain} alt="Mountain summit view" />
      </div>

      <div className={styles.aboutMeContainer}>
        <div>
          <h2>What I am working on</h2>
          <p>
            I am continuing my software development degree work while sharpening my
            Python, React, and backend API skills through hands-on projects.
          </p>
        </div>

        <div>
          <h2>Core toolkit</h2>
          <ul className={styles.skillList}>
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className={styles.linkRow}>
          <a href="mailto:bmorrissey@ggc.edu">
            <FontAwesomeIcon icon={faEnvelope} /> Email
          </a>
          <a href="https://github.com/Bmorrissey34" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGithub} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/brendan-morrissey-663468158/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
