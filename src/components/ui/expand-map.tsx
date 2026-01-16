"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion"
import { cn } from "@/lib/utils"

interface LocationMapProps {
  location?: string
  coordinates?: string
  className?: string
  onOpenMaps?: () => void
}

export function LocationMap({
  location = "Conversano, BA",
  coordinates = "40.9692° N, 17.1114° E",
  className,
  onOpenMaps,
}: LocationMapProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-50, 50], [8, -8])
  const rotateY = useTransform(mouseX, [-50, 50], [-8, 8])

  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 })
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set(e.clientX - centerX)
    mouseY.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  const handleClick = () => {
    if (isExpanded && onOpenMaps) {
      onOpenMaps()
    } else {
      setIsExpanded(!isExpanded)
    }
  }

  return (
    <div className={cn("relative", className)}>
      <motion.div
        ref={containerRef}
        className="relative w-full max-w-sm cursor-pointer overflow-hidden border-2 border-[#0f2f2f] bg-[#1a1a1a]"
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          height: isExpanded ? 280 : 160,
        }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        whileHover={{
          borderColor: "#00d4ff",
          boxShadow: "0 0 30px hsl(191 100% 50% / 0.3)",
        }}
      >
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f2f2f]/30 via-transparent to-[#ff00aa]/10" />
        
        {/* Neon glow effect */}
        <motion.div
          className="absolute inset-0 opacity-0"
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          style={{
            background: "radial-gradient(circle at center, hsl(191 100% 50%), transparent 70%)",
          }}
        />

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              {/* Map background pattern */}
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" className="text-[#00d4ff]">
                  {/* Main roads */}
                  <line x1="30%" y1="0" x2="30%" y2="100%" stroke="currentColor" strokeWidth="3" opacity="0.4" />
                  <line x1="70%" y1="0" x2="70%" y2="100%" stroke="currentColor" strokeWidth="3" opacity="0.4" />
                  <line x1="0" y1="40%" x2="100%" y2="40%" stroke="currentColor" strokeWidth="3" opacity="0.4" />
                  <line x1="0" y1="70%" x2="100%" y2="70%" stroke="currentColor" strokeWidth="3" opacity="0.4" />
                  
                  {/* Secondary streets */}
                  {[15, 50, 85].map((y, i) => (
                    <line key={`h-${i}`} x1="0" y1={`${y}%`} x2="100%" y2={`${y}%`} stroke="currentColor" strokeWidth="1" opacity="0.2" />
                  ))}
                  {[15, 50, 85].map((x, i) => (
                    <line key={`v-${i}`} x1={`${x}%`} y1="0" x2={`${x}%`} y2="100%" stroke="currentColor" strokeWidth="1" opacity="0.2" />
                  ))}
                </svg>
              </div>

              {/* Buildings - decorative rectangles */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.15, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="absolute top-[15%] left-[10%] w-12 h-8 bg-[#b0b0b0]"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.15, scale: 1 }}
                transition={{ delay: 0.15 }}
                className="absolute top-[20%] right-[15%] w-16 h-10 bg-[#b0b0b0]"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-[25%] left-[20%] w-10 h-14 bg-[#b0b0b0]"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.12, scale: 1 }}
                transition={{ delay: 0.25 }}
                className="absolute bottom-[30%] right-[25%] w-14 h-8 bg-[#b0b0b0]"
              />

              {/* Location pin */}
              <motion.div
                initial={{ scale: 0, y: -20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative">
                  {/* Pin shadow */}
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 w-4 h-2 bg-black/30 rounded-full blur-sm" />
                  {/* Pin */}
                  <svg width="32" height="40" viewBox="0 0 24 30" className="drop-shadow-lg">
                    <path
                      d="M12 0C5.4 0 0 5.4 0 12c0 9 12 18 12 18s12-9 12-18c0-6.6-5.4-12-12-12z"
                      fill="#ffff00"
                      style={{ filter: "drop-shadow(0 0 8px rgba(255,255,0,0.6))" }}
                    />
                    <circle cx="12" cy="12" r="5" fill="#1a1a1a" />
                  </svg>
                  {/* Pulse effect */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-[#ffff00]"
                    animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid pattern - only show when collapsed */}
        <motion.div
          animate={{ opacity: isExpanded ? 0 : 0.1 }}
          className="absolute inset-0"
        >
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#00d4ff" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between p-5">
          {/* Top section */}
          <div className="flex items-start justify-between">
            <motion.div
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.2 }}
              className="w-10 h-10 border-2 border-[#00d4ff] bg-[#1a1a1a] flex items-center justify-center"
              style={{ boxShadow: isHovered ? "0 0 15px hsl(191 100% 50% / 0.5)" : "none" }}
            >
              {/* Map Icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="2">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                <line x1="9" y1="3" x2="9" y2="18" />
                <line x1="15" y1="6" x2="15" y2="21" />
              </svg>
            </motion.div>

            {/* Status indicator */}
            <div className="flex items-center gap-2">
              <motion.div
                className="w-2 h-2 bg-[#00d4ff]"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ boxShadow: "0 0 8px hsl(191 100% 50% / 0.8)" }}
              />
              <span className="text-xs text-[#00d4ff] font-display tracking-wider">Live</span>
            </div>
          </div>

          {/* Bottom section */}
          <div>
            <motion.h3
              className="text-foreground font-display font-bold text-lg mb-1"
              animate={{ y: isExpanded ? 0 : 0 }}
            >
              {location}
            </motion.h3>

            <AnimatePresence>
              {isExpanded && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-muted-foreground text-sm font-mono"
                >
                  {coordinates}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Animated underline */}
            <motion.div
              className="h-[2px] bg-gradient-to-r from-[#00d4ff] via-[#ff00aa] to-[#ffff00] mt-2"
              animate={{ width: isHovered ? "100%" : "40%" }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </motion.div>

      {/* Click hint */}
      <motion.p
        className="text-center text-xs text-muted-foreground mt-3"
        animate={{ opacity: isExpanded ? 0 : 0.6 }}
      >
        Click to expand
      </motion.p>
      
      {/* Open maps hint when expanded */}
      <AnimatePresence>
        {isExpanded && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="text-center text-xs text-[#ffff00] mt-3"
          >
            Click again to open Google Maps
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
