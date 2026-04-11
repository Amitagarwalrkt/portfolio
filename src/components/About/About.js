import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";
import ScrollToTop from "../ScrollToTop/ScrollToTop";

import "./about.css";

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const leftVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const upVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <Container fluid className="about-section" id="about">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Row style={{ justifyContent: "center", padding: "10px" }}>
            <Col
              md={7}
              style={{
                justifyContent: "center",
                paddingTop: "30px",
                paddingBottom: "50px",
              }}
            >
              <motion.h1
                style={{ fontSize: "2.1em", paddingBottom: "20px" }}
                variants={leftVariants}
              >
                <span className="primary-header">Who</span> I'M
              </motion.h1>
              <motion.div variants={upVariants}>
                <Aboutcard />
              </motion.div>
            </Col>
            <Col
              md={5}
              style={{ paddingTop: "120px", paddingBottom: "50px" }}
              className="about-img"
            >
              <motion.img
                src={laptopImg}
                alt="about"
                className="img-fluid"
                variants={rightVariants}
                whileHover={{
                  scale: 1.05,
                  rotate: 1,
                  transition: { duration: 0.3 }
                }}
              />
            </Col>
          </Row>

          <motion.h1 variants={leftVariants}>
            <span className="primary-header">Skillset</span> I Work With
          </motion.h1>

          <motion.div variants={upVariants}>
            <Techstack />
          </motion.div>

          <motion.h1 variants={leftVariants}>
            <span className="primary-header">Tools</span> I use
          </motion.h1>

          <motion.div variants={upVariants}>
            <Toolstack />
          </motion.div>

          <motion.div variants={upVariants}>
            <Github />
          </motion.div>
        </motion.div>
      </Container>
      <ScrollToTop />
    </Container>
  );
}

export default About;
