import React from 'react';
import Reveal from './Reveal';
import './contact.scss';
import { FaGithub,} from 'react-icons/fa';
import { FaGitlab, FaLinkedin,} from 'react-icons/fa6';
import { MdMail } from 'react-icons/md';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <Reveal className="contact-header">
          <h2 className="contact-title">Contact me!</h2>
          <div className="title-underline"></div>
        </Reveal>

        <div className="contact-links">
          <a
            href="mailto:anishtak282@gmail.com"
            className="contact-link"
            aria-label="Email"
          >
            <MdMail/>
          </a>

          <a
            href="https://www.linkedin.com/in/anish-tak/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
            aria-label="LinkedIn"
          >
            <FaLinkedin/>
          </a>

          <a
            href="https://github.com/drowsywings"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link github-link"
            aria-label="GitHub"
          >
            <FaGithub/>
          </a>

          <a
            href="https://invent.kde.org/drowsywings/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link github-link"
            aria-label="KDE GitLab"
          >
            <FaGitlab/>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;