import { useState, useEffect, useCallback } from 'react';
import { Surah } from '@/types';
import { getSurahList } from '@/services/api';

export type GameState = 'LOADING' | 'START' | 'PLAYING' | 'GAME_OVER';

export const useQuranGame = () => {
    const [surahs, setSurahs] = useState<Surah[]>([]);
    const [gameState, setGameState] = useState<GameState>('LOADING');
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [currentSurah, setCurrentSurah] = useState<Surah | null>(null);
    const [options, setOptions] = useState<Surah[]>([]);

    useEffect(() => {
        const storedHigh = localStorage.getItem('quran-game-highscore');
        if (storedHigh) setHighScore(parseInt(storedHigh));

        getSurahList().then(data => {
            setSurahs(data);
            setGameState('START');
        }).catch(err => {
            console.error("Failed to fetch surahs", err);
            // In a real app, set error state
        });
    }, []);

    useEffect(() => {
        if (score > highScore) {
             setHighScore(score);
             localStorage.setItem('quran-game-highscore', score.toString());
        }
    }, [score, highScore]);

    const generateQuestion = useCallback(() => {
        if (surahs.length === 0) return;
        
        const randomIndex = Math.floor(Math.random() * surahs.length);
        const correct = surahs[randomIndex];
        
        // Generate 3 unique wrong answers
        const wrongOptions: Surah[] = [];
        const usedIndices = new Set([randomIndex]);
        
        while (wrongOptions.length < 3) {
            const wrongIndex = Math.floor(Math.random() * surahs.length);
            if (!usedIndices.has(wrongIndex)) {
                wrongOptions.push(surahs[wrongIndex]);
                usedIndices.add(wrongIndex);
            }
        }
        
        const allOptions = [...wrongOptions, correct].sort(() => Math.random() - 0.5);
        
        setCurrentSurah(correct);
        setOptions(allOptions);
    }, [surahs]);

    const startGame = () => {
        setScore(0);
        setGameState('PLAYING');
        generateQuestion();
    };

    const answer = (selectedSurah: Surah) => {
        if (!currentSurah) return;
        if (selectedSurah.nomor === currentSurah.nomor) {
            setScore(s => s + 1);
            generateQuestion();
            return true;
        } else {
            setGameState('GAME_OVER');
            return false;
        }
    };

    return {
        gameState,
        score,
        highScore,
        currentSurah,
        options,
        startGame,
        answer,
        surahCount: surahs.length
    };
};
