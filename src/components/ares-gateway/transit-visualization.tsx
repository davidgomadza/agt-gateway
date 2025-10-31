'use client';
import React, { useEffect, useRef } from 'react';

const TransitVisualization: React.FC = () => {
    const gateContainerRef = useRef<HTMLDivElement>(null);
    const outerRingRef = useRef<HTMLDivElement>(null);
    const diamondRingRef = useRef<HTMLDivElement>(null);
    const marsPlateRef = useRef<HTMLDivElement>(null);
    const controlPanelRef = useRef<HTMLDivElement>(null);
    const portalRef = useRef<HTMLDivElement>(null);
    const timerDisplayRef = useRef<HTMLDivElement>(null);
    const securityAlertRef = useRef<HTMLDivElement>(null);
    const keyReaderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initializeGate = () => {
            const diamondRing = diamondRingRef.current;
            if (!diamondRing) return;

            // Clear existing diamonds
            while(diamondRing.firstChild){
                diamondRing.removeChild(diamondRing.firstChild);
            }

            const numDiamonds = 84;
            const radius = 150;

            for (let i = 0; i < numDiamonds; i++) {
                const angle = (i / numDiamonds) * Math.PI * 2;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                const diamond = document.createElement('div');
                diamond.className = 'diamond';
                diamond.style.transform = `translate(${x}px, ${y}px)`;
                diamond.style.opacity = '0.8';
                diamondRing.appendChild(diamond);

                diamond.addEventListener('mouseenter', function() {
                    this.style.transform = `translate(${x}px, ${y}px) scale(1.2) translateZ(5px)`;
                    this.style.boxShadow = '0 0 25px var(--diamond-glow)';
                });

                diamond.addEventListener('mouseleave', function() {
                    this.style.transform = `translate(${x}px, ${y}px)`;
                    this.style.boxShadow = '0 0 15px var(--diamond-glow)';
                });
            }
        };

        initializeGate();

        let isDragging = false;
        let startX = 0, startY = 0;
        let currentRotationX = 0;
        let currentRotationY = 0;

        const startDrag = (e: MouseEvent | TouchEvent) => {
            isDragging = true;
            startX = 'clientX' in e ? e.clientX : e.touches[0].clientX;
            startY = 'clientY' in e ? e.clientY : e.touches[0].clientY;
            if(gateContainerRef.current) gateContainerRef.current.style.cursor = 'grabbing';
        };

        const drag = (e: MouseEvent | TouchEvent) => {
            if (!isDragging || !outerRingRef.current) return;

            const clientX = 'clientX' in e ? e.clientX : e.touches[0].clientX;
            const clientY = 'clientY' in e ? e.clientY : e.touches[0].clientY;

            const deltaX = clientX - startX;
            const deltaY = clientY - startY;

            currentRotationY += deltaX * 0.5;
            currentRotationX -= deltaY * 0.5;

            outerRingRef.current.style.transform = `rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;

            startX = clientX;
            startY = clientY;
        };

        const endDrag = () => {
            isDragging = false;
            if(gateContainerRef.current) gateContainerRef.current.style.cursor = 'grab';
        };

        const gateContainer = gateContainerRef.current;
        gateContainer?.addEventListener('mousedown', startDrag);
        gateContainer?.addEventListener('touchstart', startDrag);
        document.addEventListener('mousemove', drag);
        document.addEventListener('touchmove', drag);
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchend', endDrag);

        const showSecurityAlert = (message: string) => {
            if(!securityAlertRef.current) return;
            securityAlertRef.current.innerHTML = `<h3>SECURITY ALERT</h3><p>${message}</p>`;
            securityAlertRef.current.style.display = 'block';
        };
        
        const triggerCatastrophicFailure = () => {
            if(!portalRef.current || !securityAlertRef.current) return;
            portalRef.current.style.animation = 'implode 0.5s ease-in-out forwards';
            showSecurityAlert("CATASTROPHIC FAILURE! SYSTEM DECOHERED!");
            setTimeout(() => {
                if(portalRef.current && securityAlertRef.current) {
                    portalRef.current.style.animation = '';
                    securityAlertRef.current.style.display = 'none';
                }
            }, 3000);
        }

        const showTimer = () => {
            if(!timerDisplayRef.current) return;
            timerDisplayRef.current.style.display = 'block';
            timerDisplayRef.current.textContent = 'LONGAGO: 12s';
        };

        const startTransitCountdown = () => {
            if(!timerDisplayRef.current) return;
            let timeLeft = 12;
            const interval = setInterval(() => {
                timeLeft--;
                if(timerDisplayRef.current) timerDisplayRef.current.textContent = `LONGAGO: ${timeLeft}s`;
                if (timeLeft <= 0) {
                    clearInterval(interval);
                    if(timerDisplayRef.current) timerDisplayRef.current.style.display = 'none';
                }
            }, 1000);
            return interval;
        };
        
        const handleMarsPlateClick = () => {
            marsPlateRef.current?.classList.add('active');
            controlPanelRef.current?.classList.add('active');
            showTimer();
        };

        const handleKeyReaderClick = () => {
            if (!marsPlateRef.current?.classList.contains('active')) {
                showSecurityAlert("Mars Plate not activated. Please stand on it first.");
                return;
            }

            keyReaderRef.current?.classList.add('active');
            const countdownInterval = startTransitCountdown();

            const humanAttemptTimeout = setTimeout(() => {
                if (Math.random() > 0.5) {
                    showSecurityAlert("Human operation detected! Risk of death imminent!");
                    triggerCatastrophicFailure();
                    clearInterval(countdownInterval);
                }
            }, 8000);

            const transitTimeout = setTimeout(() => {
                keyReaderRef.current?.classList.remove('active');
                portalRef.current?.classList.add('portal-active');
                showSecurityAlert("Transit successful. Destination: Mars");
                setTimeout(() => {
                    if (securityAlertRef.current) securityAlertRef.current.style.display = 'none';
                }, 3000);
                if (timerDisplayRef.current) timerDisplayRef.current.style.display = 'none';
                clearTimeout(humanAttemptTimeout);
            }, 12000);
        };
        
        const marsPlate = marsPlateRef.current;
        marsPlate?.addEventListener('click', handleMarsPlateClick);
        const keyReader = keyReaderRef.current;
        keyReader?.addEventListener('click', handleKeyReaderClick);


        return () => {
            gateContainer?.removeEventListener('mousedown', startDrag);
            gateContainer?.removeEventListener('touchstart', startDrag);
            document.removeEventListener('mousemove', drag);
            document.removeEventListener('touchmove', drag);
            document.removeEventListener('mouseup', endDrag);
            document.removeEventListener('touchend', endDrag);
            marsPlate?.removeEventListener('click', handleMarsPlateClick);
            keyReader?.removeEventListener('click', handleKeyReaderClick);
        };
    }, []);

    return (
        <>
            <style jsx global>{`
                :root {
                    --gate-color: #2c2c2c;
                    --metal-highlight: #4a4a4a;
                    --energy-glow: #6e3cff;
                    --diamond-glow: #b3f0ff;
                    --magnet-glow: #8a2be2;
                    --plate-gold: #ffd700;
                    --north-arrow: #00ff99;
                    --hologram-red: #ff3333;
                    --base-glow: #00ff7f;
                    --gimbal-glow: #55d4ff;
                }
                .transit-body {
                    margin: 0;
                    padding: 0;
                    background: linear-gradient(to bottom, #87ceeb, #b0e0e6);
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    overflow: hidden;
                    height: 100vh;
                    width: 100vw;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    perspective: 1000px;
                }
                .scene {
                    position: relative;
                    width: 100%;
                    max-width: 1200px;
                    height: 80vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .gate-container {
                    position: relative;
                    width: 100%;
                    max-width: 800px;
                    height: 100%;
                    transform-style: preserve-3d;
                    cursor: grab;
                }
                .pedestal {
                    position: absolute;
                    bottom: 0;
                    width: 100%;
                    height: 15%;
                    background: var(--gate-color);
                    border-top: 2px solid var(--metal-highlight);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 10;
                }
                .pedestal-text {
                    color: var(--base-glow);
                    font-family: monospace;
                    font-size: 0.8rem;
                    text-align: center;
                    letter-spacing: 1px;
                    animation: pulse 2s infinite alternate;
                }
                @keyframes pulse {
                    from { opacity: 0.7; }
                    to { opacity: 1; }
                }
                .outer-ring {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border: 15px solid var(--gate-color);
                    border-radius: 50%;
                    box-shadow: 0 0 30px rgba(0,0,0,0.5);
                    background: linear-gradient(135deg, #1a1a1a, #333);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform-style: preserve-3d;
                    transition: transform 0.5s ease-out;
                }
                .outer-ring::before {
                    content: '';
                    position: absolute;
                    width: 95%;
                    height: 95%;
                    border: 3px solid var(--metal-highlight);
                    border-radius: 50%;
                    z-index: -1;
                }
                .gimbal-outer {
                    position: absolute;
                    width: 90%;
                    height: 90%;
                    border: 5px solid var(--metal-highlight);
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform-style: preserve-3d;
                    animation: gimbalRotate 10s linear infinite;
                }
                .gimbal-inner {
                    position: absolute;
                    width: 80%;
                    height: 80%;
                    border: 3px solid var(--gimbal-glow);
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform-style: preserve-3d;
                    animation: gimbalRotate 15s linear infinite reverse;
                }
                @keyframes gimbalRotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .north-indicator {
                    position: absolute;
                    top: -20px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(0,0,0,0.7);
                    padding: 5px 10px;
                    border-radius: 15px;
                    color: var(--north-arrow);
                    font-size: 0.7rem;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    z-index: 20;
                    pointer-events: none;
                }
                .north-indicator::before {
                    content: '↑';
                    font-size: 1.2rem;
                }
                .diamond-ring {
                    position: absolute;
                    width: 70%;
                    height: 70%;
                    border: 2px dashed var(--diamond-glow);
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform-style: preserve-3d;
                    z-index: 5;
                }
                .diamond {
                    position: absolute;
                    width: 20px;
                    height: 20px;
                    background: radial-gradient(circle at 30% 30%, #ffffff, var(--diamond-glow));
                    border-radius: 50%;
                    box-shadow: 0 0 15px var(--diamond-glow);
                    transform: translateZ(0);
                    transition: all 0.3s ease;
                }
                .diamond:hover {
                    transform: scale(1.2) translateZ(5px);
                    box-shadow: 0 0 25px var(--diamond-glow);
                }
                .portal {
                    position: absolute;
                    width: 40%;
                    height: 40%;
                    border: 5px solid var(--magnet-glow);
                    border-radius: 50%;
                    background: linear-gradient(135deg, var(--energy-glow), #2a0845);
                    box-shadow: inset 0 0 50px rgba(138, 43, 226, 0.5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 15;
                    overflow: hidden;
                }
                .portal::before {
                    content: '';
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    background: radial-gradient(circle, transparent, rgba(0,0,0,0.8) 70%);
                    z-index: -1;
                }
                .portal-energy {
                    position: absolute;
                    width: 80%;
                    height: 80%;
                    border-radius: 50%;
                    background: conic-gradient(from 0deg, var(--energy-glow) 0%, #2a0845 25%, var(--energy-glow) 50%, #2a0845 75%, var(--energy-glow) 100%);
                    animation: spin 8s linear infinite;
                    z-index: -1;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .mars-plate {
                    position: absolute;
                    width: 20%;
                    height: 20%;
                    background: linear-gradient(135deg, #ddd, #fff);
                    border-radius: 50%;
                    box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    cursor: pointer;
                    z-index: 20;
                    transition: all 0.5s ease;
                }
                .mars-plate.active {
                    box-shadow: 0 0 40px var(--plate-gold);
                    transform: scale(1.05);
                }
                .mars-plate::before {
                    content: '';
                    position: absolute;
                    width: 80%;
                    height: 80%;
                    border: 2px solid rgba(255,255,255,0.3);
                    border-radius: 50%;
                }
                .mars-plate::after {
                    content: 'MARS PLATE';
                    color: #333;
                    font-size: 0.6rem;
                    font-weight: bold;
                    text-shadow: 0 0 5px white;
                }
                .south-entrance {
                    position: absolute;
                    width: 30%;
                    height: 30%;
                    border: 3px solid var(--metal-highlight);
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    right: -15%;
                    transform: translateX(-50%);
                    z-index: 18;
                    background: rgba(0,0,0,0.3);
                    backdrop-filter: blur(5px);
                }
                .south-entrance::before {
                    content: 'SOUTH ENTRANCE';
                    position: absolute;
                    top: -20px;
                    color: var(--metal-highlight);
                    font-size: 0.6rem;
                    font-weight: bold;
                }
                .control-panel {
                    position: absolute;
                    width: 150px;
                    height: 80px;
                    background: rgba(0,0,0,0.8);
                    border: 2px solid var(--hologram-red);
                    border-radius: 8px;
                    right: -20%;
                    top: 50%;
                    transform: translateY(-50%);
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    z-index: 25;
                    opacity: 0;
                    pointer-events: none;
                    transition: opacity 0.5s ease;
                }
                .control-panel.active {
                    opacity: 1;
                    pointer-events: auto;
                }
                .control-panel h3 {
                    color: var(--hologram-red);
                    font-size: 0.7rem;
                    margin: 0 0 5px 0;
                    text-align: center;
                    font-family: monospace;
                    letter-spacing: 1px;
                }
                .control-panel .activation-code {
                    color: var(--hologram-red);
                    font-size: 0.6rem;
                    font-family: monospace;
                    text-align: center;
                    line-height: 1.2;
                    word-wrap: break-word;
                    max-width: 100%;
                    animation: blink 1s step-end infinite;
                }
                @keyframes blink {
                    from, to { opacity: 1; }
                    50% { opacity: 0; }
                }
                .key-reader {
                    width: 30px;
                    height: 30px;
                    background: var(--magnet-glow);
                    border-radius: 50%;
                    margin-top: 10px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .key-reader:hover {
                    box-shadow: 0 0 15px var(--magnet-glow);
                    transform: scale(1.1);
                }
                .key-reader.active {
                    animation: pulseKey 1s infinite;
                }
                @keyframes pulseKey {
                    0% { box-shadow: 0 0 10px var(--magnet-glow); }
                    50% { box-shadow: 0 0 25px var(--magnet-glow); }
                    100% { box-shadow: 0 0 10px var(--magnet-glow); }
                }
                .portal-active {
                    animation: portalPulse 1s infinite;
                }
                @keyframes portalPulse {
                    0% { box-shadow: inset 0 0 50px rgba(138, 43, 226, 0.5); }
                    50% { box-shadow: inset 0 0 100px rgba(138, 43, 226, 0.8); }
                    100% { box-shadow: inset 0 0 50px rgba(138, 43, 226, 0.5); }
                }
                .environment {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: -1;
                    overflow: hidden;
                }
                .background-mountains {
                    position: absolute;
                    width: 100%;
                    height: 40%;
                    background: linear-gradient(to bottom, #87ceeb, #b0e0e6);
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
                }
                .foreground-columns {
                    position: absolute;
                    width: 100%;
                    height: 60%;
                    bottom: 0;
                    display: flex;
                    justify-content: space-around;
                    align-items: flex-end;
                    z-index: 5;
                }
                .column {
                    width: 50px;
                    height: 100%;
                    background: linear-gradient(to bottom, #8b4513, #cd853f);
                    border: 2px solid #654321;
                    border-radius: 5px 5px 0 0;
                    position: relative;
                }
                .column::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 30%;
                    background: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIj4KPGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iOCIgZmlsbD0ibGlnaHRncmVlbiIvPgo8L3N2Zz4=');
                    background-size: 10px 10px;
                    opacity: 0.3;
                }
                .instructions {
                    position: absolute;
                    top: 20px;
                    left: 20px;
                    background: rgba(0,0,0,0.7);
                    color: white;
                    padding: 15px;
                    border-radius: 10px;
                    max-width: 300px;
                    font-size: 0.8rem;
                    z-index: 100;
                    box-shadow: 0 0 20px rgba(0,0,0,0.5);
                }
                .instructions h2 {
                    color: var(--hologram-red);
                    margin-top: 0;
                }
                .instructions p {
                    margin: 10px 0;
                    line-height: 1.4;
                }
                .instructions .note {
                    color: yellow;
                    font-weight: bold;
                }
                .security-alert {
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: rgba(255,0,0,0.9);
                    color: white;
                    padding: 20px;
                    border-radius: 10px;
                    text-align: center;
                    z-index: 1000;
                    display: none;
                    animation: shake 0.5s;
                }
                @keyframes shake {
                    0%, 100% { transform: translate(-50%, -50%) rotate(0deg); }
                    25% { transform: translate(-50%, -50%) rotate(-5deg); }
                    75% { transform: translate(-50%, -50%) rotate(5deg); }
                }
                @keyframes implode {
                    from { transform: scale(1); opacity: 1; }
                    to { transform: scale(0); opacity: 0; }
                }
                .timer {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    background: rgba(0,0,0,0.7);
                    color: var(--hologram-red);
                    padding: 5px 10px;
                    border-radius: 5px;
                    font-family: monospace;
                    font-size: 0.9rem;
                    z-index: 100;
                    display: none;
                }
                @media (max-width: 768px) {
                    .gate-container { max-width: 600px; }
                    .outer-ring { border-width: 10px; }
                    .pedestal-text { font-size: 0.6rem; }
                    .instructions { left: 10px; right: 10px; width: calc(100% - 20px); font-size: 0.7rem; }
                }
                @media (max-width: 480px) {
                    .gate-container { max-width: 400px; }
                    .outer-ring { border-width: 8px; }
                    .mars-plate { width: 25%; height: 25%; }
                    .portal { width: 50%; height: 50%; }
                    .control-panel { width: 120px; height: 60px; }
                }
            `}</style>
            <div className="transit-body">
                <div className="scene">
                    <div className="gate-container" ref={gateContainerRef}>
                        <div className="environment">
                            <div className="background-mountains"></div>
                            <div className="foreground-columns">
                                <div className="column"></div>
                                <div className="column"></div>
                                <div className="column"></div>
                                <div className="column"></div>
                                <div className="column"></div>
                            </div>
                        </div>
                        <div className="pedestal">
                            <div className="pedestal-text" id="gateCoordinates">GATE: 00083678902848678908888888888888888888888888888888881</div>
                        </div>
                        <div className="outer-ring" ref={outerRingRef}>
                            <div className="gimbal-outer">
                                <div className="gimbal-inner">
                                    <div className="north-indicator">True North</div>
                                    <div className="diamond-ring" ref={diamondRingRef}></div>
                                    <div className="portal" ref={portalRef}>
                                        <div className="portal-energy"></div>
                                    </div>
                                    <div className="mars-plate" ref={marsPlateRef}></div>
                                    <div className="south-entrance" id="southEntrance"></div>
                                    <div className="control-panel" ref={controlPanelRef}>
                                        <h3>DAVIDGOMADZA CONTROL</h3>
                                        <div className="activation-code" id="activationCode">(ajuttttt...juer.start)ok.start</div>
                                        <div className="key-reader" ref={keyReaderRef}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="instructions">
                    <h2>Davidgomadza Mars Gate</h2>
                    <p><strong>How to Interact:</strong></p>
                    <p>1. Click and drag the gate to rotate it.</p>
                    <p>2. Hover over diamonds to see them glow and spin.</p>
                    <p>3. Click the Mars Plate to activate it.</p>
                    <p>4. The control panel will appear. Click the key reader to simulate transit.</p>
                    <p className="note">Note: Only Davidgomadza can operate this gate. Unauthorized use risks catastrophic failure.</p>
                </div>
                <div className="security-alert" ref={securityAlertRef}></div>
                <div className="timer" ref={timerDisplayRef}>LONGAGO: 12s</div>
            </div>
        </>
    );
};

export default TransitVisualization;
