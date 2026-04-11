import React from "react";
import { Col, Row } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiGit,
} from "react-icons/di";
import {
  SiFirebase,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiMui,
} from "react-icons/si";

function Techstack() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const iconVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  const hoverVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <DiJavascript1 />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <SiTailwindcss />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <DiNodejs />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <DiReact />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <DiMongodb />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <SiNextdotjs />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <DiGit />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <SiFirebase />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <SiRedux />
          </motion.div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <SiMui />
          </motion.div>
        </Col>
      </Row>
    </motion.div>
  );
}

export default Techstack;
