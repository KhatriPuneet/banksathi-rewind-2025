import { useEffect, useRef } from 'react';
import { Howl } from 'howler';

// Placeholder sound URLs - in a real app these would be assets
const CLICK_SOUND = 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3';
const SWIPE_SOUND = 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3';
const CELEBRATION_SOUND = 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3';

export default function useSound() {
    const clickRef = useRef(null);
    const swipeRef = useRef(null);
    const celebrationRef = useRef(null);

    useEffect(() => {
        clickRef.current = new Howl({ src: [CLICK_SOUND], volume: 0.5 });
        swipeRef.current = new Howl({ src: [SWIPE_SOUND], volume: 0.3 });
        celebrationRef.current = new Howl({ src: [CELEBRATION_SOUND], volume: 0.5 });
    }, []);

    const playClick = () => {
        clickRef.current?.play();
        if (navigator.vibrate) navigator.vibrate(10);
    };

    const playSwipe = () => {
        swipeRef.current?.play();
        if (navigator.vibrate) navigator.vibrate(5);
    };

    const playCelebration = () => {
        celebrationRef.current?.play();
        if (navigator.vibrate) navigator.vibrate([50, 30, 50]);
    };

    return { playClick, playSwipe, playCelebration };
}
