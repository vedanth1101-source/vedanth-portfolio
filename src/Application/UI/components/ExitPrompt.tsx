import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import UIEventBus from '../EventBus';

/**
 * Shown while the camera is inside the monitor. Leaving used to be discoverable
 * only by accident — you moved the cursor off the screen and got pulled out —
 * so this states the deliberate way to do it.
 *
 * Sits below the CRT so it never overlaps the desktop the user is reading, and
 * fades out shortly after arriving so it does not become permanent furniture.
 */
const VISIBLE_MS = 6000;

type ExitPromptProps = {};

const ExitPrompt: React.FC<ExitPromptProps> = () => {
    const [inMonitor, setInMonitor] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        let hideTimer: ReturnType<typeof setTimeout>;

        UIEventBus.on('enterMonitor', () => {
            setInMonitor(true);
            setVisible(true);
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => setVisible(false), VISIBLE_MS);
        });

        UIEventBus.on('leftMonitor', () => {
            setInMonitor(false);
            setVisible(false);
            clearTimeout(hideTimer);
        });

        return () => clearTimeout(hideTimer);
    }, []);

    if (!inMonitor) return <></>;

    return (
        <motion.div
            initial="hide"
            variants={vars}
            animate={visible ? 'visible' : 'hide'}
            style={styles.container}
        >
            <p style={styles.text}>
                Press <span style={styles.key}>ESC</span> to step back from the
                computer
            </p>
        </motion.div>
    );
};

const vars = {
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, delay: 0.6, ease: 'easeOut' },
    },
    hide: {
        opacity: 0,
        y: 8,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

const styles: StyleSheetCSS = {
    container: {
        position: 'absolute',
        bottom: 24,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 5,
    },
    text: {
        background: 'rgba(0, 0, 0, 0.82)',
        color: '#ffffff',
        padding: '5px 14px',
        margin: 0,
        fontSize: 13,
        letterSpacing: 0.2,
    },
    key: {
        display: 'inline-block',
        background: '#c0c0c0',
        color: '#000000',
        padding: '0 5px',
        margin: '0 3px',
        borderTop: '1px solid #ffffff',
        borderLeft: '1px solid #ffffff',
        borderBottom: '1px solid #404040',
        borderRight: '1px solid #404040',
        fontSize: 11,
        fontWeight: 'bold',
    },
};

export default ExitPrompt;
