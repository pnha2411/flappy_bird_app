"use client"

import { useState, useEffect } from "react"
import { GameScreen } from "./components/game-screen"
import { MainMenu } from "./components/main-menu"
import { Inventory } from "./components/inventory"
import { Shop } from "./components/shop"
import { Leaderboard } from "./components/leaderboard"
import { WalletProvider } from "./components/wallet-provider"
import { useMiniKit } from '@coinbase/onchainkit/minikit';

export type GameState = "menu" | "playing" | "gameOver" | "inventory" | "shop" | "leaderboard"

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("menu")
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [flappyBalance, setFlappyBalance] = useState(0)
  const { setFrameReady, isFrameReady } = useMiniKit();

  useEffect(() => {
    if (!isFrameReady) setFrameReady();
  }, [isFrameReady, setFrameReady]);

  useEffect(() => {
    const savedHighScore = localStorage.getItem("highScore")
    const savedBalance = localStorage.getItem("flappyBalance")
    if (savedHighScore) setHighScore(Number.parseInt(savedHighScore))
    if (savedBalance) setFlappyBalance(Number.parseInt(savedBalance))
  }, [])

  const handleGameEnd = (finalScore: number, tokensEarned: number) => {
    setScore(finalScore)
    if (finalScore > highScore) {
      setHighScore(finalScore)
      localStorage.setItem("highScore", finalScore.toString())
    }

    const newBalance = flappyBalance + tokensEarned
    setFlappyBalance(newBalance)
    localStorage.setItem("flappyBalance", newBalance.toString())

    setGameState("gameOver")
  }

  const renderCurrentScreen = () => {
    switch (gameState) {
      case "playing":
        return <GameScreen onGameEnd={handleGameEnd} onBackToMenu={() => setGameState("menu")} />
      case "inventory":
        return <Inventory flappyBalance={flappyBalance} onBackToMenu={() => setGameState("menu")} />
      case "shop":
        return (
          <Shop
            flappyBalance={flappyBalance}
            setFlappyBalance={setFlappyBalance}
            onBackToMenu={() => setGameState("menu")}
          />
        )
      case "leaderboard":
        return <Leaderboard currentScore={score} onBackToMenu={() => setGameState("menu")} />
      default:
        return (
          <MainMenu
            gameState={gameState}
            setGameState={setGameState}
            score={score}
            highScore={highScore}
            flappyBalance={flappyBalance}
          />
        )
    }
  }

  return (
    <WalletProvider>
      <div className="min-h-screen bg-gradient-to-b from-sky-400 to-sky-600 overflow-hidden">
        {renderCurrentScreen()}
      </div>
    </WalletProvider>
  )
}
