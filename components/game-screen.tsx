"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Pause, Play } from "lucide-react"

interface GameScreenProps {
  onGameEnd: (score: number, tokensEarned: number) => void
  onBackToMenu: () => void
}

interface Bird {
  x: number
  y: number
  velocity: number
  rotation: number
}

interface Pipe {
  x: number
  topHeight: number
  bottomY: number
  passed: boolean
  isReward?: boolean
  moving?: boolean
  moveDirection?: number
}

interface PowerUp {
  x: number
  y: number
  type: "shield" | "magnet" | "speed"
  collected: boolean
}

export function GameScreen({ onGameEnd, onBackToMenu }: GameScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const [score, setScore] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [gameRunning, setGameRunning] = useState(true)
  const [combo, setCombo] = useState(0)
  const [tokensEarned, setTokensEarned] = useState(0)
  const [activePowerUps, setActivePowerUps] = useState<string[]>([])

  // Game state
  const gameState = useRef({
    bird: { x: 100, y: 300, velocity: 0, rotation: 0 } as Bird,
    pipes: [] as Pipe[],
    powerUps: [] as PowerUp[],
    lastPipeTime: 0,
    lastPowerUpTime: 0,
    gameSpeed: 2,
    gravity: 0.5,
    jumpForce: -8,
    perfectPassBonus: 0,
    shieldActive: false,
    magnetActive: false,
    speedBoostActive: false,
  })

  const CANVAS_WIDTH = 400
  const CANVAS_HEIGHT = 600
  const PIPE_WIDTH = 60
  const PIPE_GAP = 150
  const BIRD_SIZE = 30

  const initGame = useCallback(() => {
    gameState.current = {
      bird: { x: 100, y: 300, velocity: 0, rotation: 0 },
      pipes: [],
      powerUps: [],
      lastPipeTime: 0,
      lastPowerUpTime: 0,
      gameSpeed: 2,
      gravity: 0.5,
      jumpForce: -8,
      perfectPassBonus: 0,
      shieldActive: false,
      magnetActive: false,
      speedBoostActive: false,
    }
    setScore(0)
    setCombo(0)
    setTokensEarned(0)
    setActivePowerUps([])
  }, [])

  const jump = useCallback(() => {
    if (!gameRunning || isPaused) return
    gameState.current.bird.velocity = gameState.current.jumpForce
  }, [gameRunning, isPaused])

  const spawnPipe = useCallback((currentTime: number) => {
    if (currentTime - gameState.current.lastPipeTime > 2000) {
      const topHeight = Math.random() * (CANVAS_HEIGHT - PIPE_GAP - 100) + 50
      const isReward = Math.random() < 0.3
      const isMoving = Math.random() < 0.2

      gameState.current.pipes.push({
        x: CANVAS_WIDTH,
        topHeight,
        bottomY: topHeight + PIPE_GAP,
        passed: false,
        isReward,
        moving: isMoving,
        moveDirection: isMoving ? (Math.random() < 0.5 ? 1 : -1) : 0,
      })
      gameState.current.lastPipeTime = currentTime
    }
  }, [])

  const spawnPowerUp = useCallback((currentTime: number) => {
    if (currentTime - gameState.current.lastPowerUpTime > 5000 && Math.random() < 0.3) {
      const types: ("shield" | "magnet" | "speed")[] = ["shield", "magnet", "speed"]
      gameState.current.powerUps.push({
        x: CANVAS_WIDTH,
        y: Math.random() * (CANVAS_HEIGHT - 100) + 50,
        type: types[Math.floor(Math.random() * types.length)],
        collected: false,
      })
      gameState.current.lastPowerUpTime = currentTime
    }
  }, [])

  const checkCollisions = useCallback(() => {
    const bird = gameState.current.bird

    // Ground and ceiling collision
    if (bird.y > CANVAS_HEIGHT - BIRD_SIZE || bird.y < 0) {
      if (!gameState.current.shieldActive) {
        return true
      } else {
        gameState.current.shieldActive = false
        setActivePowerUps((prev) => prev.filter((p) => p !== "shield"))
        bird.y = Math.max(BIRD_SIZE, Math.min(CANVAS_HEIGHT - BIRD_SIZE, bird.y))
        return false
      }
    }

    // Pipe collisions
    for (const pipe of gameState.current.pipes) {
      if (bird.x + BIRD_SIZE > pipe.x && bird.x < pipe.x + PIPE_WIDTH) {
        if (bird.y < pipe.topHeight || bird.y + BIRD_SIZE > pipe.bottomY) {
          if (!gameState.current.shieldActive) {
            return true
          } else {
            gameState.current.shieldActive = false
            setActivePowerUps((prev) => prev.filter((p) => p !== "shield"))
            return false
          }
        }

        // Perfect pass detection
        if (!pipe.passed) {
          const pipeCenter = pipe.topHeight + PIPE_GAP / 2
          const birdCenter = bird.y + BIRD_SIZE / 2
          const distance = Math.abs(birdCenter - pipeCenter)

          if (distance < 20) {
            gameState.current.perfectPassBonus += 10
            setCombo((prev) => prev + 1)
          } else {
            setCombo(0)
          }
        }
      }
    }

    return false
  }, [])

  const updateGame = useCallback(
    (currentTime: number) => {
      if (!gameRunning || isPaused) return

      const bird = gameState.current.bird
      const speed = gameState.current.speedBoostActive ? gameState.current.gameSpeed * 1.5 : gameState.current.gameSpeed

      // Update bird
      bird.velocity += gameState.current.gravity
      bird.y += bird.velocity
      bird.rotation = Math.min(Math.max(bird.velocity * 3, -30), 90)

      // Update pipes
      gameState.current.pipes = gameState.current.pipes.filter((pipe) => {
        pipe.x -= speed

        // Moving pipes
        if (pipe.moving) {
          pipe.topHeight += pipe.moveDirection! * 0.5
          pipe.bottomY = pipe.topHeight + PIPE_GAP

          if (pipe.topHeight < 50 || pipe.bottomY > CANVAS_HEIGHT - 50) {
            pipe.moveDirection! *= -1
          }
        }

        // Score when passing pipe
        if (!pipe.passed && bird.x > pipe.x + PIPE_WIDTH) {
          pipe.passed = true
          const baseScore = pipe.isReward ? 2 : 1
          const comboMultiplier = Math.max(1, combo * 0.5)
          const newScore = Math.floor(baseScore * comboMultiplier) + gameState.current.perfectPassBonus
          setScore((prev) => prev + newScore)
          setTokensEarned((prev) => prev + Math.floor(newScore / 10))
          gameState.current.perfectPassBonus = 0
        }

        return pipe.x > -PIPE_WIDTH
      })

      // Update power-ups
      gameState.current.powerUps = gameState.current.powerUps.filter((powerUp) => {
        powerUp.x -= speed

        // Magnet effect
        if (gameState.current.magnetActive && !powerUp.collected) {
          const dx = bird.x - powerUp.x
          const dy = bird.y - powerUp.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < 100) {
            powerUp.x += dx * 0.1
            powerUp.y += dy * 0.1
          }
        }

        // Collision with bird
        if (
          !powerUp.collected &&
          bird.x + BIRD_SIZE > powerUp.x &&
          bird.x < powerUp.x + 30 &&
          bird.y + BIRD_SIZE > powerUp.y &&
          bird.y < powerUp.y + 30
        ) {
          powerUp.collected = true

          switch (powerUp.type) {
            case "shield":
              gameState.current.shieldActive = true
              setActivePowerUps((prev) => [...prev.filter((p) => p !== "shield"), "shield"])
              setTimeout(() => {
                gameState.current.shieldActive = false
                setActivePowerUps((prev) => prev.filter((p) => p !== "shield"))
              }, 5000)
              break
            case "magnet":
              gameState.current.magnetActive = true
              setActivePowerUps((prev) => [...prev.filter((p) => p !== "magnet"), "magnet"])
              setTimeout(() => {
                gameState.current.magnetActive = false
                setActivePowerUps((prev) => prev.filter((p) => p !== "magnet"))
              }, 3000)
              break
            case "speed":
              gameState.current.speedBoostActive = true
              setActivePowerUps((prev) => [...prev.filter((p) => p !== "speed"), "speed"])
              setTimeout(() => {
                gameState.current.speedBoostActive = false
                setActivePowerUps((prev) => prev.filter((p) => p !== "speed"))
              }, 4000)
              break
          }
        }

        return powerUp.x > -30 && !powerUp.collected
      })

      // Spawn new elements
      spawnPipe(currentTime)
      spawnPowerUp(currentTime)

      // Check collisions
      if (checkCollisions()) {
        setGameRunning(false)
        onGameEnd(score, tokensEarned)
        return
      }
    },
    [gameRunning, isPaused, score, tokensEarned, combo, spawnPipe, spawnPowerUp, checkCollisions, onGameEnd],
  )

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = "#87CEEB"
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

    // Draw clouds
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
    for (let i = 0; i < 3; i++) {
      const x = ((Date.now() * 0.01 + i * 150) % (CANVAS_WIDTH + 100)) - 50
      const y = 50 + i * 30
      ctx.beginPath()
      ctx.arc(x, y, 20, 0, Math.PI * 2)
      ctx.arc(x + 25, y, 25, 0, Math.PI * 2)
      ctx.arc(x + 50, y, 20, 0, Math.PI * 2)
      ctx.fill()
    }

    // Draw pipes
    gameState.current.pipes.forEach((pipe) => {
      ctx.fillStyle = pipe.isReward ? "#FFD700" : "#228B22"

      // Top pipe
      ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight)
      // Bottom pipe
      ctx.fillRect(pipe.x, pipe.bottomY, PIPE_WIDTH, CANVAS_HEIGHT - pipe.bottomY)

      // Reward gate indicator
      if (pipe.isReward) {
        ctx.fillStyle = "#FFA500"
        ctx.fillRect(pipe.x, pipe.topHeight, PIPE_WIDTH, PIPE_GAP)
        ctx.fillStyle = "#FFD700"
        ctx.font = "12px Arial"
        ctx.textAlign = "center"
        ctx.fillText("BONUS", pipe.x + PIPE_WIDTH / 2, pipe.topHeight + PIPE_GAP / 2)
      }
    })

    // Draw power-ups
    gameState.current.powerUps.forEach((powerUp) => {
      const colors = {
        shield: "#4169E1",
        magnet: "#FF1493",
        speed: "#FF4500",
      }

      ctx.fillStyle = colors[powerUp.type]
      ctx.beginPath()
      ctx.arc(powerUp.x + 15, powerUp.y + 15, 15, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = "white"
      ctx.font = "10px Arial"
      ctx.textAlign = "center"
      ctx.fillText(powerUp.type[0].toUpperCase(), powerUp.x + 15, powerUp.y + 20)
    })

    // Draw bird
    const bird = gameState.current.bird
    ctx.save()
    ctx.translate(bird.x + BIRD_SIZE / 2, bird.y + BIRD_SIZE / 2)
    ctx.rotate((bird.rotation * Math.PI) / 180)

    // Bird body
    ctx.fillStyle = gameState.current.shieldActive ? "#4169E1" : "#FFD700"
    ctx.beginPath()
    ctx.arc(0, 0, BIRD_SIZE / 2, 0, Math.PI * 2)
    ctx.fill()

    // Bird beak
    ctx.fillStyle = "#FFA500"
    ctx.beginPath()
    ctx.moveTo(BIRD_SIZE / 2, 0)
    ctx.lineTo(BIRD_SIZE / 2 + 10, -5)
    ctx.lineTo(BIRD_SIZE / 2 + 10, 5)
    ctx.closePath()
    ctx.fill()

    // Bird eye
    ctx.fillStyle = "white"
    ctx.beginPath()
    ctx.arc(-5, -8, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = "black"
    ctx.beginPath()
    ctx.arc(-3, -8, 3, 0, Math.PI * 2)
    ctx.fill()

    ctx.restore()

    // Shield effect
    if (gameState.current.shieldActive) {
      ctx.strokeStyle = "#4169E1"
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(bird.x + BIRD_SIZE / 2, bird.y + BIRD_SIZE / 2, BIRD_SIZE / 2 + 10, 0, Math.PI * 2)
      ctx.stroke()
    }
  }, [])

  const gameLoop = useCallback(
    (currentTime: number) => {
      updateGame(currentTime)
      draw()

      if (gameRunning) {
        animationRef.current = requestAnimationFrame(gameLoop)
      }
    },
    [updateGame, draw, gameRunning],
  )

  useEffect(() => {
    initGame()
    animationRef.current = requestAnimationFrame(gameLoop)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [initGame, gameLoop])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault()
        jump()
      }
    }

    const handleClick = () => jump()

    window.addEventListener("keydown", handleKeyPress)
    const canvas = canvasRef.current
    if (canvas) {
      canvas.addEventListener("click", handleClick)
    }

    return () => {
      window.removeEventListener("keydown", handleKeyPress)
      if (canvas) {
        canvas.removeEventListener("click", handleClick)
      }
    }
  }, [jump])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="w-full max-w-md flex items-center justify-between mb-4">
        <Button variant="outline" onClick={onBackToMenu} className="bg-white/90">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" onClick={() => setIsPaused(!isPaused)} className="bg-white/90">
          {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </Button>
      </div>

      {/* Game Canvas */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="border-4 border-white rounded-lg shadow-lg cursor-pointer"
        />

        {/* Game HUD */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="bg-black/50 text-white px-3 py-1 rounded">Score: {score}</div>
          <div className="bg-yellow-600/80 text-white px-3 py-1 rounded">${tokensEarned}</div>
        </div>

        {/* Combo Display */}
        {combo > 0 && (
          <div className="absolute top-16 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-3 py-1 rounded font-bold">
            Combo x{combo}!
          </div>
        )}

        {/* Active Power-ups */}
        {activePowerUps.length > 0 && (
          <div className="absolute bottom-4 left-4 flex gap-2">
            {activePowerUps.map((powerUp, index) => (
              <div key={index} className="bg-purple-600 text-white px-2 py-1 rounded text-xs">
                {powerUp.toUpperCase()}
              </div>
            ))}
          </div>
        )}

        {/* Pause Overlay */}
        {isPaused && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold mb-4">Game Paused</h3>
              <Button onClick={() => setIsPaused(false)}>
                <Play className="h-4 w-4 mr-2" />
                Resume
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-4 text-center text-white/80 text-sm max-w-md">
        <p>Tap screen or press SPACE to fly</p>
        <p>Fly through golden gates for bonus tokens!</p>
        <p>Collect power-ups: Shield, Magnet, Speed Boost</p>
      </div>
    </div>
  )
}
