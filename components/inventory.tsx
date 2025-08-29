"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Star } from "lucide-react"

interface InventoryProps {
  flappyBalance: number
  onBackToMenu: () => void
}

const mockNFTs = [
  {
    id: 1,
    name: "Golden Bird",
    rarity: "Legendary",
    stats: { speed: 85, bonus: 25, tokenBoost: 15 },
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 2,
    name: "Speed Demon",
    rarity: "Epic",
    stats: { speed: 95, bonus: 15, tokenBoost: 10 },
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    id: 3,
    name: "Lucky Charm",
    rarity: "Rare",
    stats: { speed: 70, bonus: 30, tokenBoost: 20 },
    image: "/placeholder.svg?height=100&width=100",
  },
]

export function Inventory({ flappyBalance, onBackToMenu }: InventoryProps) {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Legendary":
        return "text-yellow-500"
      case "Epic":
        return "text-purple-500"
      case "Rare":
        return "text-blue-500"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="min-h-screen p-4">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" onClick={onBackToMenu} className="bg-white/90">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>
          <div className="bg-white/90 px-4 py-2 rounded-lg font-bold">${flappyBalance} FLAPPY</div>
        </div>

        <h1 className="text-3xl font-bold text-white mb-6 text-center">My NFTs</h1>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockNFTs.map((nft) => (
            <Card key={nft.id} className="bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <img
                    src={nft.image || "/placeholder.svg"}
                    alt={nft.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <CardTitle className="flex items-center justify-between">
                  <span>{nft.name}</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className={`text-sm ${getRarityColor(nft.rarity)}`}>{nft.rarity}</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm">Speed:</span>
                    <span className="font-bold">{nft.stats.speed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Bonus Rate:</span>
                    <span className="font-bold">{nft.stats.bonus}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Token Boost:</span>
                    <span className="font-bold">{nft.stats.tokenBoost}%</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" size="sm">
                    Equip
                  </Button>
                  <Button variant="outline" size="sm">
                    Upgrade
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {mockNFTs.length === 0 && (
          <div className="text-center text-white/80 mt-12">
            <p className="text-xl mb-4">No NFTs yet!</p>
            <p>Play games to earn tokens and mint your first Bird NFT</p>
          </div>
        )}
      </div>
    </div>
  )
}
