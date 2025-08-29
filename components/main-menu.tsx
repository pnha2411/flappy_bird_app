"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Coins, Package, ShoppingCart, Settings, Play } from "lucide-react"
import { WalletConnection } from "@/components/wallet-connection"
import type { GameState } from "@/app/page"

interface MainMenuProps {
  gameState: GameState
  setGameState: (state: GameState) => void
  score: number
  highScore: number
  flappyBalance: number
}

export function MainMenu({ gameState, setGameState, score, highScore, flappyBalance }: MainMenuProps) {
  const isGameOver = gameState === "gameOver"

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">NFT Hunt</h1>
          <p className="text-xl text-white/90 drop-shadow">Flappy Bird Web3</p>
        </div>

        {/* Wallet Connection */}
        <WalletConnection />

        {/* Game Over Stats */}
        {isGameOver && (
          <Card className="bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-center">Game Over!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Score:</span>
                <span className="font-bold">{score}</span>
              </div>
              <div className="flex justify-between">
                <span>Tokens Earned:</span>
                <span className="font-bold text-yellow-600">+{Math.floor(score / 10)}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Card */}
        <Card className="bg-white/90 backdrop-blur-sm">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-600" />
                <span>High Score</span>
              </div>
              <span className="font-bold">{highScore}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Coins className="h-5 w-5 text-yellow-500" />
                <span>$FLAPPY</span>
              </div>
              <span className="font-bold">{flappyBalance}</span>
            </div>
          </CardContent>
        </Card>

        {/* Play Button */}
        <Button
          onClick={() => setGameState("playing")}
          className="w-full h-14 text-lg font-bold bg-green-500 hover:bg-green-600 text-white"
        >
          <Play className="h-6 w-6 mr-2" />
          {isGameOver ? "Play Again" : "Start Game"}
        </Button>

        {/* Navigation Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={() => setGameState("inventory")} className="bg-white/90 backdrop-blur-sm">
            <Package className="h-4 w-4 mr-2" />
            Inventory
          </Button>
          <Button variant="outline" onClick={() => setGameState("shop")} className="bg-white/90 backdrop-blur-sm">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Shop
          </Button>
          <Button
            variant="outline"
            onClick={() => setGameState("leaderboard")}
            className="bg-white/90 backdrop-blur-sm"
          >
            <Trophy className="h-4 w-4 mr-2" />
            Leaderboard
          </Button>
          <Button variant="outline" className="bg-white/90 backdrop-blur-sm">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>
    </div>
  )
}
