import React, { useEffect, useRef, useState } from 'react';
// import eventBus from '../EventBus';
import { motion } from 'framer-motion';
import UIEventBus from '../EventBus';

const BEGIN_TEXT = 'Click anywhere to begin';
const ENTER_TEXT = 'Hover over the monitor to enter';

type Phase = 'begin' | 'enter';

type HelpPromptProps = {};

const HelpPrompt: React.FC<HelpPromptProps> = () => {
    const [helpText, setHelpText] = useState('');
    const [visible, setVisible] = useState(true);
    const [phase, setPhase] = useState<Phase>('begin');
    const visRef = useRef(visible);
    const phaseRef = useRef(phase);

    // Type `text` one character at a time, playing the keyboard click sound
    // per character (via the _AUTO_ postMessage the audio layer listens for).
    // Bails out if the prompt has hidden or the phase has moved on, so a
    // click landing mid-type does not leave two loops writing at once.
    const typeText = (
        text: string,
        i: number,
        curText: string,
        forPhase: Phase
    ) => {
        if (i < text.length && visRef.current && phaseRef.current === forPhase) {
            setTimeout(() => {
                if (!visRef.current || phaseRef.current !== forPhase) return;
                window.postMessage(
                    { type: 'keydown', key: `_AUTO_${text[i]}` },
                    '*'
                );

                setHelpText(curText + text[i]);
                typeText(text, i + 1, curText + text[i], forPhase);
            }, Math.random() * 120 + 50);
        }
    };

    useEffect(() => {
        setTimeout(() => {
            typeText(BEGIN_TEXT, 0, '', 'begin');
        }, 500);

        // First click starts the experience; swap the prompt to point people
        // at the monitor rather than hiding it — entering is a hover, which is
        // not discoverable on its own.
        const onMouseDown = () => {
            if (phaseRef.current === 'begin') {
                setPhase('enter');
            }
        };
        document.addEventListener('mousedown', onMouseDown);

        UIEventBus.on('enterMonitor', () => {
            setVisible(false);
        });
    }, []);

    useEffect(() => {
        phaseRef.current = phase;
        if (phase === 'enter') {
            setHelpText('');
            setTimeout(() => {
                typeText(ENTER_TEXT, 0, '', 'enter');
            }, 150);
        }
    }, [phase]);

    useEffect(() => {
        if (visible == false) {
            window.postMessage({ type: 'keydown', key: `_AUTO_` }, '*');
        }
        visRef.current = visible;
    }, [visible]);

    return helpText.length > 0 ? (
        <motion.div
            variants={vars}
            animate={visible ? 'visible' : 'hide'}
            style={styles.container}
        >
            <p>{helpText}</p>
            <div style={styles.blinkingContainer}>
                <div className="blinking-cursor" />
            </div>
        </motion.div>
    ) : (
        <></>
    );
};

const vars = {
    visible: {
        opacity: 1,
    },
    hide: {
        y: 12,
        opacity: 0,
        transition: {
            duration: 0.5,
            ease: 'easeOut',
        },
    },
};

const styles: StyleSheetCSS = {
    container: {
        position: 'absolute',
        bottom: 64,
        background: 'black',
        padding: 4,
        paddingLeft: 16,
        paddingRight: 16,
        textAlign: 'center',
        display: 'flex',
        alignItems: 'flex-end',
    },
    blinkingContainer: {
        // width: 100,
        // height: 100,
        marginLeft: 8,
        paddingBottom: 2,
        paddingRight: 4,
    },
};

export default HelpPrompt;
