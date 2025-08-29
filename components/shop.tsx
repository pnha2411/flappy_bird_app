"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ShoppingCart, Zap, Shield, Magnet } from "lucide-react"

interface ShopProps {
  flappyBalance: number
  setFlappyBalance: (balance: number) => void
  onBackToMenu: () => void
}

const shopItems = [
  {
    id: 1,
    name: "Shield Power-up",
    description: "One-time collision immunity",
    price: 50,
    icon: Shield,
    type: "powerup",
  },
  {
    id: 2,
    name: "Speed Boost",
    description: "Faster flight for higher rewards",
    price: 30,
    icon: Zap,
    type: "powerup",
  },
  {
    id: 3,
    name: "Magnet",
    description: "Attract nearby tokens automatically",
    price: 40,
    icon: Magnet,
    type: "powerup",
  },
  {
    id: 4,
    name: "Basic Bird NFT",
    description: "Mint your first Bird NFT",
    price: 500,
    icon: ShoppingCart,
    type: "nft",
  },
  {
    id: 5,
    name: "Rare Bird NFT",
    description: "Higher stats and better rewards",
    price: 1000,
    icon: ShoppingCart,
    type: "nft",
  },
]

export function Shop({ flappyBalance, setFlappyBalance, onBackToMenu }: ShopProps) {
  const [purchaseMessage, setPurchaseMessage] = useState("")

  const handlePurchase = (item: (typeof shopItems)[0]) => {
    if (flappyBalance >= item.price) {
      setFlappyBalance(flappyBalance - item.price)
      localStorage.setItem("flappyBalance", (flappyBalance - item.price).toString())
      setPurchaseMessage(`Successfully purchased ${item.name}!`)
      setTimeout(() => setPurchaseMessage(""), 3000)
    } else {
      setPurchaseMessage("Insufficient $FLAPPY tokens!")
      setTimeout(() => setPurchaseMessage(""), 3000)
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

        <h1 className="text-3xl font-bold text-white mb-6 text-center">Shop</h1>

        {/* Purchase Message */}
        {purchaseMessage && (
          <div className="mb-6 p-4 bg-green-500/90 text-white rounded-lg text-center">{purchaseMessage}</div>
        )}

        {/* Shop Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shopItems.map((item) => {
            const Icon = item.icon
            const canAfford = flappyBalance >= item.price

            return (
              <Card key={item.id} className="bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <CardTitle className="text-center">{item.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4 text-center">{item.description}</p>
                  <div className="text-center mb-4">
                    <span className="text-2xl font-bold text-yellow-600">${item.price}</span>
                    <span className="text-sm text-gray-500 ml-1">FLAPPY</span>
                  </div>
                  <Button className="w-full" disabled={!canAfford} onClick={() => handlePurchase(item)}>
                    {canAfford ? "Purchase" : "Insufficient Funds"}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-white/90 backdrop-blur-sm rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">How to Earn $FLAPPY</h2>
          <ul className="space-y-2 text-sm">
            <li>• Play the game and score points (1 token per 10 points)</li>
            <li>• Fly through golden reward gates for bonus tokens</li>
            <li>• Achieve perfect passes through pipe centers</li>
            <li>• Build combo streaks for multiplied rewards</li>
            <li>• Participate in tournaments and events</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
