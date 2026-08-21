import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import ScrollToTop from "../ScrollToTop/ScrollToTop";
import ProjectCard from "./ProjectCards";

import PrivateChat from "../../Assets/Projects/PrivateChat.png";
import Portfolio from "../../Assets/Projects/Portfolio.png";
import studentResultTracker from "../../Assets/Projects/studentResultTracker.png";
import ResumeMaker from "../../Assets/Projects/ResumeMaker.png";

import "./project.css";

function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <Container fluid className="project-section" id="projects">
      <Container>
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h1 className="project-heading">
            My Recent <strong className="Fluorescent-Blue">Works </strong>
          </h1>
          <p>Here are a few projects I've worked on recently.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
            <Col md={6} lg={4} className="project-card">
              <motion.div variants={cardVariants}>
                <ProjectCard
                  imgPath={studentResultTracker}
                  title="Student Result Tracker"
                  description="This is a CLI based Student ERP clone website that uses React.js and CSS in the front end and NodeJs and express js in backend and mySQL as Database."
                  ghLink="https://github.com/Amitagarwalrkt/StudentResultTracker"
                  demoLink="https://studentresulttracker.netlify.app/"
                />
              </motion.div>
            </Col>

            <Col md={6} lg={4} className="project-card">
              <motion.div variants={cardVariants}>
                <ProjectCard
                  imgPath={Portfolio}
                  title="Portfolio Website"
                  description="My personal Portfolio Website build with React and Bootstrap. It is fully responsive website which supports both dark and light mode."
                  ghLink="https://github.com/amitagarwalrkt/Portfolio"
                  demoLink="https://amitagarwalrkt.editorx.io/amitpf"
                />
              </motion.div>
            </Col>

            <Col md={6} lg={4} className="project-card">
              <motion.div variants={cardVariants}>
                <ProjectCard
                  imgPath={PrivateChat}
                  title="Chat Bot Portfolio"
                  description="A Personal Chat Bot Application to share resources and hangout with friends build with HTML, css, and javasript. Have features which allows user for now about me by using predefing keywords."
                  ghLink="https://github.com/Amitagarwalrkt/ChatBotportfolio"
                  demoLink="https://amitchatbotpf.netlify.app/"
                />
              </motion.div>
            </Col>

            <Col md={6} lg={4} className="project-card">
              <motion.div variants={cardVariants}>
                <ProjectCard
                  imgPath={ResumeMaker}
                  title="Resume Maker"
                  description="A simple resume making application built with React and Bootstrap. It allows users to create professional resumes with ease."
                  ghLink="https://github.com/Amitagarwalrkt/Resume-Maker"
                  demoLink="https://resumemaker.netlify.app/"
                />
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
      <ScrollToTop />
    </Container>
  );
}

export default Projects;
