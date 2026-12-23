// display victory message
// display player's statistics
// new game button

import { useEffect, useRef } from "react";
import '../styles/VictoryModal.css'

export function VictoryModal({flips, lowScore, onRestart}) {
    const winModal = useRef(null);

    useEffect(() => {
        const dialog = winModal.current;

        dialog.showModal();

        return () => dialog.close();
    }, []);

    return (
        <dialog className="victory-modal" ref={winModal}>
            <h2>You Win!</h2>
            <p>Cards Flipped: {flips}</p>
            <p>Best Score: {lowScore}</p>
            <button onClick={onRestart}>New Game</button>
        </dialog>
    )

}

// see native HTML dialog element for showModal() functionality
