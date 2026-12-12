* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    width: 100%;
    height: 100vh;
    overflow: hidden;

    background: linear-gradient(
        to bottom,
        #080f30,
        #172b58,
        #354d72
    );

    font-family: Georgia, serif;
}

/* BACKGROUND */

.sky {
    position: absolute;
    width: 100%;
    height: 100%;
    overflow: hidden;
}

/* BULAN */

.moon {
    position: absolute;
    top: 8%;
    right: 15%;

    width: 85px;
    height: 85px;

    border-radius: 50%;
    background: #fff4d6;

    box-shadow:
        0 0 35px #fff0c9,
        0 0 80px #fff0c955;

    animation: moonGlow 3s infinite alternate;
}

@keyframes moonGlow {
    from {
        box-shadow: 0 0 25px #fff0c9;
    }

    to {
        box-shadow: 0 0 65px #fff0c9;
    }
}

/* BINTANG */

.stars {
    position: absolute;
    width: 100%;
    height: 100%;
}

.star {
    position: absolute;
    color: white;

    animation: twinkle 2s infinite alternate;
}

@keyframes twinkle {
    from {
        opacity: .2;
        transform: scale(.7);
    }

    to {
        opacity: 1;
        transform: scale(1.2);
    }
}

/* TULISAN */

.message {
    position: absolute;
    top: 23%;

    width: 100%;
    padding: 15px;

    text-align: center;
    z-index: 5;
}

.message h1 {
    color: #fff5f5;

    font-size: clamp(25px, 5vw, 45px);
    font-style: italic;

    text-shadow: 0 0 20px #ffd9e8;
}

.message p {
    color: #e8e9ff;

    margin-top: 18px;
    font-size: 17px;
    letter-spacing: 2px;
}

/* TAMAN BUNGA */

.garden {
    position: absolute;
    bottom: 0;

    width: 100%;
    height: 100%;
}

.flower {
    position: absolute;
    bottom: 0;

    transform-origin: bottom center;

    animation: grow 3s ease-out forwards;
}

@keyframes grow {
    from {
        transform: scaleY(0);
    }

    to {
        transform: scaleY(1);
    }
}

/* BATANG */

.stem {
    position: absolute;
    bottom: 0;
    left: 50%;

    width: 5px;
    height: var(--height);

    background: linear-gradient(
        #8cbd83,
        #315e43
    );

    border-radius: 10px;
    transform: translateX(-50%);
}

/* DAUN */

.leaf {
    position: absolute;

    width: 65px;
    height: 25px;

    background: linear-gradient(
        45deg,
        #315e43,
        #8bb77c
    );

    border-radius: 100% 0 100% 0;

    bottom: var(--leaf-bottom);
}

.leaf.left {
    right: 2px;
    transform: rotate(25deg);
}

.leaf.right {
    left: 2px;
    transform: scaleX(-1) rotate(25deg);
}

/* BUNGA LILY */

.lily {
    position: absolute;

    bottom: calc(var(--height) - 12px);
    left: 50%;

    width: 120px;
    height: 120px;

    transform: translateX(-50%);
    transform-origin: bottom center;

    animation: sway 4s ease-in-out infinite alternate;
}

@keyframes sway {
    from {
        rotate: -5deg;
    }

    to {
        rotate: 5deg;
    }
}

/* KELOPAK */

.petal {
    position: absolute;

    left: 50%;
    bottom: 50%;

    width: 36px;
    height: 72px;

    background: linear-gradient(
        to top,
        #e5d9df,
        #ffffff,
        #fff3f5
    );

    border-radius: 50% 50% 45% 45%;

    transform-origin: bottom center;

    box-shadow: 0 0 10px #ffffff66;

    animation: bloom 2s ease-out forwards;
}

.petal:nth-child(1) {
    transform: translateX(-50%) rotate(0deg);
}

.petal:nth-child(2) {
    transform: translateX(-50%) rotate(60deg);
}

.petal:nth-child(3) {
    transform: translateX(-50%) rotate(120deg);
}

.petal:nth-child(4) {
    transform: translateX(-50%) rotate(180deg);
}

.petal:nth-child(5) {
    transform: translateX(-50%) rotate(240deg);
}

.petal:nth-child(6) {
    transform: translateX(-50%) rotate(300deg);
}

@keyframes bloom {
    from {
        scale: .2;
    }

    to {
        scale: 1;
    }
}

/* TENGAH BUNGA */

.center {
    position: absolute;

    width: 15px;
    height: 15px;

    background: #e9bd63;
    border-radius: 50%;

    left: 50%;
    top: 50%;

    transform: translate(-50%, -50%);

    box-shadow: 0 0 12px #ffe5a0;

    z-index: 3;
}

/* KELOPAK JATUH */

.falling-petals {
    position: absolute;

    width: 100%;
    height: 100%;

    pointer-events: none;
}

.falling {
    position: absolute;
    top: -30px;

    color: #fff1f5;

    animation: fall linear infinite;
}

@keyframes fall {
    to {
        transform: translateY(110vh) rotate(360deg);
    }
}

/* TOMBOL MUSIK */

#musicBtn {
    position: absolute;

    bottom: 30px;
    left: 50%;

    transform: translateX(-50%);

    padding: 12px 25px;

    border: 1px solid #ffffff80;
    border-radius: 30px;

    background: #ffffff20;
    color: white;

    font-size: 15px;
    cursor: pointer;

    backdrop-filter: blur(10px);

    z-index: 10;

    transition: .3s;
}

#musicBtn:hover {
    background: #ffffff40;

    box-shadow: 0 0 15px #ffffff80;
}

/* RESPONSIVE */

@media (max-width: 600px) {

    .moon {
        width: 60px;
        height: 60px;
    }

    .message {
        top: 22%;
    }

    .message p {
        font-size: 13px;
    }

}
