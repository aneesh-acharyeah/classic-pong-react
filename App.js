import React, { useEffect, useRef, useState } from "react";

const WIDTH = 600;
const HEIGHT = 400;
const PADDLE_HEIGHT = 80;
const PADDLE_WIDTH = 10;
const BALL_SIZE = 15;
const PADDLE_SPEED = 8;
const BALL_SPEED = 5;

export default function PongGame() {
  const [paddle1Y, setPaddle1Y] = useState(HEIGHT / 2 - PADDLE_HEIGHT / 2);
  const [paddle2Y, setPaddle2Y] = useState(HEIGHT / 2 - PADDLE_HEIGHT / 2);
  const [ballX, setBallX] = useState(WIDTH / 2 - BALL_SIZE / 2);
  const [ballY, setBallY] = useState(HEIGHT / 2 - BALL_SIZE / 2);
  const [ballDirX, setBallDirX] = useState(BALL_SPEED);
  const [ballDirY, setBallDirY] = useState(BALL_SPEED);
  const requestRef = useRef();

  const keysDown = useRef({});

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysDown.current[e.key] = true;
    };
    const handleKeyUp = (e) => {
      keysDown.current[e.key] = false;
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Game loop
  useEffect(() => {
    const update = () => {
      // Move paddle1 (W/S)
      if (keysDown.current["w"] && paddle1Y > 0) {
        setPaddle1Y((y) => Math.max(0, y - PADDLE_SPEED));
      } else if (keysDown.current["s"] && paddle1Y < HEIGHT - PADDLE_HEIGHT) {
        setPaddle1Y((y) => Math.min(HEIGHT - PADDLE_HEIGHT, y + PADDLE_SPEED));
      }
      // Move paddle2 (Arrow Up/Down)
      if (keysDown.current["ArrowUp"] && paddle2Y > 0) {
        setPaddle2Y((y) => Math.max(0, y - PADDLE_SPEED));
      } else if (
        keysDown.current["ArrowDown"] &&
        paddle2Y < HEIGHT - PADDLE_HEIGHT
      ) {
        setPaddle2Y((y) => Math.min(HEIGHT - PADDLE_HEIGHT, y + PADDLE_SPEED));
      }

      // Move ball
      let nextBallX = ballX + ballDirX;
      let nextBallY = ballY + ballDirY;

      // Ball collision with top/bottom
      if (nextBallY < 0 || nextBallY + BALL_SIZE > HEIGHT) {
        setBallDirY((dirY) => -dirY);
      }

      // Ball collision with paddle1
      if (
        nextBallX < PADDLE_WIDTH &&
        nextBallY + BALL_SIZE > paddle1Y &&
        nextBallY < paddle1Y + PADDLE_HEIGHT
      ) {
        setBallDirX((dirX) => -dirX);
      }

      // Ball collision with paddle2
      if (
        nextBallX + BALL_SIZE > WIDTH - PADDLE_WIDTH &&
        nextBallY + BALL_SIZE > paddle2Y &&
        nextBallY < paddle2Y + PADDLE_HEIGHT
      ) {
        setBallDirX((dirX) => -dirX);
      }

      // Ball goes past left or right (reset center)
      if (nextBallX < 0 || nextBallX + BALL_SIZE > WIDTH) {
        nextBallX = WIDTH / 2 - BALL_SIZE / 2;
        nextBallY = HEIGHT / 2 - BALL_SIZE / 2;
      }

      setBallX(nextBallX);
      setBallY(nextBallY);

      requestRef.current = requestAnimationFrame(update);
    };
    requestRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(requestRef.current);
  }, [ballX, ballY, ballDirX, ballDirY, paddle1Y, paddle2Y]);

  return (
    <div
      tabIndex={0}
      style={{
        outline: "none",
        backgroundColor: "#000",
        width: WIDTH,
        height: HEIGHT,
        position: "relative",
        margin: "20px auto",
      }}
    >
      {/* Left Paddle */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: paddle1Y,
          width: PADDLE_WIDTH,
          height: PADDLE_HEIGHT,
          backgroundColor: "white",
          borderRadius: 4,
        }}
      />
      {/* Right Paddle */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: paddle2Y,
          width: PADDLE_WIDTH,
          height: PADDLE_HEIGHT,
          backgroundColor: "white",
          borderRadius: 4,
        }}
      />
      {/* Ball */}
      <div
        style={{
          position: "absolute",
          left: ballX,
          top: ballY,
          width: BALL_SIZE,
          height: BALL_SIZE,
          backgroundColor: "white",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 10,
          width: "100%",
          textAlign: "center",
          color: "white",
          fontFamily: "Arial",
          letterSpacing: "2px",
        }}
      >
        <p>Player 1: W/S keys | Player 2: Arrow Up/Down keys</p>
      </div>
    </div>
  );
}
