import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./preloader.css";

function Pre(props) {
  return (
    <AnimatePresence>
      {props.load && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.1,
            transition: {
              duration: 0.8,
              ease: [0.4, 0, 0.2, 1]
            }
          }}
        >
          <motion.div
            className="preloader-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              transition: {
                duration: 0.6,
                ease: "easeOut"
              }
            }}
          >
            <motion.div
              className="loading-spinner"
              animate={{
                rotate: 360,
                transition: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }
              }}
            />
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  delay: 0.3,
                  duration: 0.6
                }
              }}
            >
              Loading...
            </motion.h2>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Pre;
