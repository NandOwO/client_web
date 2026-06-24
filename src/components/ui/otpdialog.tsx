"use client"

import { useEffect, useState } from "react"
import { Button } from "./button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./dialog"
import { Input } from "./input"

export default function OTPDialog({ 
  open, 
  onOpenChange,
  onVerifySuccess 
}: { 
  open: boolean, 
  onOpenChange: (open: boolean) => void,
  onVerifySuccess?: () => void 
}) {
  const [otp, setOtp] = useState(["", "", "", ""])
  const [message, setMessage] = useState("")
  const [timeLeft, setTimeLeft] = useState(60)
  const [canResend, setCanResend] = useState(false)

  // Countdown timer
  useEffect(() => {
    if (!open) return; // Only count down when open
    if (timeLeft <= 0) {
      setCanResend(true)
      return
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    return () => clearTimeout(timer)
  }, [timeLeft, open])

  // Reset when dialog opens
  useEffect(() => {
    if (open) {
      setOtp(["", "", "", ""])
      setMessage("")
      setTimeLeft(60)
      setCanResend(false)
    }
  }, [open])

  const handleChange = (value: string, index: number) => {
    if (/^\d?$/.test(value)) {
      const updated = [...otp]
      updated[index] = value
      setOtp(updated)
      if (value && index < otp.length - 1) {
        const nextInput = document.getElementById(`otp-${index + 1}`)
        nextInput?.focus()
      }
    }
  }

  const handleVerify = () => {
    if (otp.every((d) => d !== "")) {
      setMessage("✅ Verificado correctamente! Activando 2FA...")
      setTimeout(() => {
        if (onVerifySuccess) onVerifySuccess()
        onOpenChange(false)
      }, 1500)
    } else {
      setMessage("⚠️ Por favor ingresa los 4 dígitos del código.")
    }
  }

  const handleResend = () => {
    setMessage("Se ha reenviado el código a tu correo.")
    setOtp(["", "", "", ""])
    setTimeLeft(60)
    setCanResend(false)
    document.getElementById("otp-0")?.focus()
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0")
    const s = (seconds % 60).toString().padStart(2, "0")
    return `${m}:${s}`
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm !rounded-xl p-6">
        <DialogHeader className="text-center mb-4">
          <DialogTitle className="text-lg font-semibold text-gray-800">Verificación 2FA</DialogTitle>
          <DialogDescription className="text-sm text-gray-500 mt-1">
            Ingresa el código de 4 dígitos enviado al correo de la universidad.
          </DialogDescription>
        </DialogHeader>

        <p className="text-center text-xs text-gray-500 mb-4">
          Paso 1 de 1: Verificar identidad
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-3 mb-4">
          {otp.map((digit, idx) => (
            <Input
              key={idx}
              id={`otp-${idx}`}
              value={digit}
              onChange={(e) => handleChange(e.target.value, idx)}
              className="w-14 h-14 text-center text-lg font-medium rounded-md border border-gray-300 focus:border-[#00513b] focus:ring-1 focus:ring-[#00513b]"
              maxLength={1}
            />
          ))}
        </div>

        {/* Timer */}
        {!canResend && (
          <p className="text-center text-xs text-gray-500 mb-2">
            Puedes reenviar el código en <strong>{formatTime(timeLeft)}</strong>
          </p>
        )}

        {/* Buttons */}
        <div className="flex flex-col gap-2">
          <Button className="w-full bg-[#00513b] hover:bg-[#004532] text-white" onClick={handleVerify}>
            Verificar Código
          </Button>

          <Button
            variant="outline"
            className="w-full flex justify-between items-center text-gray-600 hover:text-gray-900"
            onClick={handleResend}
            disabled={!canResend}
          >
            {canResend ? "Enviar de nuevo" : "Reenviar código"}
            {!canResend && (
              <span className="text-xs text-gray-500">{formatTime(timeLeft)}</span>
            )}
          </Button>
        </div>

        {/* Feedback message */}
        {message && (
          <p className="mt-3 text-center text-sm font-bold text-gray-600">{message}</p>
        )}
      </DialogContent>
    </Dialog>
  )
}
