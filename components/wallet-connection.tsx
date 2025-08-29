"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Wallet, LogOut } from "lucide-react"
import { useWallet } from "@/components/wallet-provider"

export function WalletConnection() {
  const { isConnected, address, balance, connectWallet, disconnectWallet } = useWallet()

  if (isConnected) {
    return (
      <Card className="bg-white/90 backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">Connected</span>
            </div>
            <Button variant="ghost" size="sm" onClick={disconnectWallet} className="h-8 px-2">
              <LogOut className="h-3 w-3" />
            </Button>
          </div>
          <div className="text-xs text-gray-600 mb-1">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </div>
          <div className="text-sm font-bold">{balance} ETH</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Button onClick={connectWallet} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
      <Wallet className="h-4 w-4 mr-2" />
      Connect Wallet
    </Button>
  )
}
