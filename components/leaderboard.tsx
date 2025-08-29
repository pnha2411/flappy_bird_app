"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Trophy, Medal, Award } from "lucide-react"

interface LeaderboardProps {
  currentScore: number
  onBackToMenu: () => void
}

const mockLeaderboard = [
  { rank: 1, name: "CryptoFlyer", score: 2847, tokens: 284, address: "0x1234...5678" },
  { rank: 2, name: "NFTBird", score: 2156, tokens: 215, address: "0x2345...6789" },
  { rank: 3, name: "TokenHunter", score: 1923, tokens: 192, address: "0x3456...7890" },
  { rank: 4, name: "FlappyMaster", score: 1687, tokens: 168, address: "0x4567...8901" },
  { rank: 5, name: "SkyDiver", score: 1534, tokens: 153, address: "0x5678...9012" },
  { rank: 6, name: "WingCommander", score: 1298, tokens: 129, address: "0x6789...0123" },
  { rank: 7, name: "AirAce", score: 1156, tokens: 115, address: "0x7890...1234" },
  { rank: 8, name: "CloudSurfer", score: 987, tokens: 98, address: "0x8901...2345" },
  { rank: 9, name: "SkyWalker", score: 834, tokens: 83, address: "0x9012...3456" },
  { rank: 10, name: "FlightPath", score: 756, tokens: 75, address: "0x0123...4567" },
]

export function Leaderboard({ currentScore, onBackToMenu }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-sm font-bold text-gray-600">#{rank}</span>
    }
  }

  const currentRank =
    mockLeaderboard.findIndex((player) => currentScore > player.score) + 1 || mockLeaderboard.length + 1

  return (
    <div className="min-h-screen p-4">
      <div className="w-full max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" onClick={onBackToMenu} className="bg-white/90">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>
        </div>

        <h1 className="text-3xl font-bold text-white mb-6 text-center">Global Leaderboard</h1>

        {/* Current Player Stats */}
        {currentScore > 0 && (
          <Card className="bg-white/90 backdrop-blur-sm mb-6">
            <CardHeader>
              <CardTitle className="text-center">Your Best Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    #{currentRank}
                  </div>
                  <div>
                    <div className="font-bold">You</div>
                    <div className="text-sm text-gray-600">0x1234...abcd</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">{currentScore}</div>
                  <div className="text-sm text-yellow-600">${Math.floor(currentScore / 10)} FLAPPY</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Leaderboard */}
        <Card className="bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-center">Top Players</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {mockLeaderboard.map((player) => (
                <div
                  key={player.rank}
                  className={`flex items-center justify-between p-4 ${
                    player.rank <= 3 ? "bg-gradient-to-r from-yellow-50 to-yellow-100" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex items-center justify-center">{getRankIcon(player.rank)}</div>
                    <div>
                      <div className="font-bold">{player.name}</div>
                      <div className="text-sm text-gray-600">{player.address}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">{player.score.toLocaleString()}</div>
                    <div className="text-sm text-yellow-600">${player.tokens} FLAPPY</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tournament Info */}
        <Card className="bg-white/90 backdrop-blur-sm mt-6">
          <CardHeader>
            <CardTitle className="text-center">Weekly Tournament</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">Compete for exclusive NFT rewards!</p>
              <div className="flex justify-center gap-4 text-sm">
                <div>
                  <div className="font-bold text-yellow-600">1st Place</div>
                  <div>Legendary Bird NFT</div>
                </div>
                <div>
                  <div className="font-bold text-gray-400">2nd Place</div>
                  <div>Epic Bird NFT</div>
                </div>
                <div>
                  <div className="font-bold text-amber-600">3rd Place</div>
                  <div>Rare Bird NFT</div>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-4">Tournament resets every Sunday at 00:00 UTC</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
