import { useReducer, useCallback, useEffect, useMemo } from 'react';

const initialState = {
    userInput: '',
    startTime: null,
    endTime: null,
    errorCount: 0,
    totalKeyPresses: 0
};

const typingReducer = (state, action) => {
    switch (action.type) {
        case 'RESET':
            return initialState;
        case 'START_TIMER':
            return { ...state, startTime: Date.now() };
        case 'END_TIMER':
            return { ...state, endTime: Date.now() };
        case 'INPUT_CHANGE':
            return {
                ...state,
                userInput: action.payload.input,
                totalKeyPresses: state.totalKeyPresses + 1,
                errorCount: action.payload.isError ? state.errorCount + 1 : state.errorCount
            };
        case 'BACKSPACE':
            return { ...state, userInput: state.userInput.slice(0, -1) };
        default:
            return state;
    }
};

export const useTypingEngine = (text) => {
    const [state, dispatch] = useReducer(typingReducer, initialState);
    const { userInput, startTime, endTime, errorCount, totalKeyPresses } = state;

    const isFinished = text && userInput.length === text.length;

    const handleKeyDown = useCallback((e) => {
        if (isFinished || !text) return;

        // Prevent space scrolling
        if (e.key === ' ') e.preventDefault();

        // Ignore modifiers (Shift, Ctrl, Alt, etc.) if they are pressed alone
        if (e.key.length > 1 && e.key !== 'Backspace') return;

        if (!startTime) {
            dispatch({ type: 'START_TIMER' });
        }

        if (e.key === 'Backspace') {
            dispatch({ type: 'BACKSPACE' });
            return;
        }

        const currentIndex = userInput.length;
        const expectedChar = text[currentIndex];

        const isCorrect = e.key === expectedChar;
        const newInput = isCorrect ? userInput + e.key : userInput;

        // Only advance input if correct (strict mode) OR update error count
        // Current logic: We block input if wrong? Original code:
        // if (e.key === expectedChar) setUserInput... else setErrorCount...
        // So yes, we only append if correct.

        if (isCorrect) {
            dispatch({
                type: 'INPUT_CHANGE',
                payload: { input: newInput, isError: false }
            });
        } else {
            // Register error but don't advance cursor
            dispatch({
                type: 'INPUT_CHANGE',
                payload: { input: userInput, isError: true }
            });
        }

    }, [userInput, text, startTime, isFinished]);

    // Finish check
    useEffect(() => {
        if (text && userInput.length === text.length && !endTime) {
            dispatch({ type: 'END_TIMER' });
        }
    }, [userInput, text, endTime]);

    const wpm = useMemo(() => {
        if (!startTime) return 0;
        const timeEnd = endTime || Date.now();
        const timeInMinutes = (timeEnd - startTime) / 60000;
        if (timeInMinutes <= 0) return 0;
        return Math.round((userInput.length / 5) / timeInMinutes);
    }, [userInput.length, startTime, endTime]);

    const accuracy = useMemo(() => {
        return totalKeyPresses > 0
            ? Math.round(((totalKeyPresses - errorCount) / totalKeyPresses) * 100)
            : 100;
    }, [totalKeyPresses, errorCount]);

    const reset = useCallback(() => {
        dispatch({ type: 'RESET' });
    }, []);

    // Soft reset (keeps stats? No, original softReset cleared everything too)
    const softReset = reset;

    return {
        userInput,
        wpm,
        accuracy,
        isFinished,
        handleKeyDown,
        reset,
        softReset
    };
};
