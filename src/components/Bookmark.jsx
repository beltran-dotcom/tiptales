import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Bookmark.css';

const Bookmark = ({ show }) => {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="bookmark-wrapper"
                    initial={{ y: -500, opacity: 0, rotate: 15 }}
                    animate={{
                        y: 0,
                        opacity: 1,
                        rotate: 0,
                        transition: {
                            type: "spring",
                            stiffness: 80,
                            damping: 12,
                            mass: 1.2
                        }
                    }}
                    exit={{
                        y: -500,
                        opacity: 0,
                        transition: { duration: 0.8, ease: "anticipate" }
                    }}
                >
                    <div className="bookmark-string"></div>
                    <div className="bookmark-leather">
                        <div className="bookmark-shape">
                            <span className="bookmark-icon">⚜️</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Bookmark;
