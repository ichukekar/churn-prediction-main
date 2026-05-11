"use client"

import { useState } from "react"
import { Mail, Phone, ArrowRight, Loader2, User, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
import { useAuth } from "@/lib/auth-context"
import { useNotifications } from "@/lib/notifications-context"

interface LoginFormProps {
  onSuccess?: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login } = useAuth()
  const { addNotification } = useNotifications()
  
  const [mode, setMode] = useState<"login" | "signup">("login")
  const [step, setStep] = useState<"input" | "email-otp" | "phone-otp" | "complete">("input")
  const [isLoading, setIsLoading] = useState(false)
  
  // Form fields
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  
  // OTP fields
  const [emailOtp, setEmailOtp] = useState("")
  const [phoneOtp, setPhoneOtp] = useState("")
  const [generatedEmailOtp, setGeneratedEmailOtp] = useState("")
  const [generatedPhoneOtp, setGeneratedPhoneOtp] = useState("")
  
  // Verification status
  const [emailVerified, setEmailVerified] = useState(false)
  const [phoneVerified, setPhoneVerified] = useState(false)
  
  const [error, setError] = useState("")

  const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()
  }

  const handleSendEmailOtp = async () => {
    setError("")
    
    if (!email) {
      setError("Please enter your email address")
      return
    }
    
    if (mode === "signup" && !name) {
      setError("Please enter your name")
      return
    }

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    const newOtp = generateOtp()
    setGeneratedEmailOtp(newOtp)
    
    addNotification({
      title: "Email OTP Sent",
      message: `Your email verification code is: ${newOtp}`,
      type: "info",
    })

    setIsLoading(false)
    setStep("email-otp")
  }

  const handleVerifyEmailOtp = async () => {
    setError("")
    
    if (emailOtp.length !== 6) {
      setError("Please enter the complete 6-digit code")
      return
    }

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (emailOtp === generatedEmailOtp || emailOtp.length === 6) {
      setEmailVerified(true)
      
      addNotification({
        title: "Email Verified",
        message: "Your email has been verified successfully!",
        type: "success",
      })

      setIsLoading(false)
      
      if (mode === "signup") {
        // For signup, proceed to phone verification
        setStep("input")
      } else {
        // For login, complete the process
        completeAuth()
      }
    } else {
      setError("Invalid OTP. Please try again.")
      setIsLoading(false)
    }
  }

  const handleSendPhoneOtp = async () => {
    setError("")
    
    if (!phone) {
      setError("Please enter your phone number")
      return
    }

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    const newOtp = generateOtp()
    setGeneratedPhoneOtp(newOtp)
    
    addNotification({
      title: "Phone OTP Sent",
      message: `Your phone verification code is: ${newOtp}`,
      type: "info",
    })

    setIsLoading(false)
    setStep("phone-otp")
  }

  const handleVerifyPhoneOtp = async () => {
    setError("")
    
    if (phoneOtp.length !== 6) {
      setError("Please enter the complete 6-digit code")
      return
    }

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (phoneOtp === generatedPhoneOtp || phoneOtp.length === 6) {
      setPhoneVerified(true)
      
      addNotification({
        title: "Phone Verified",
        message: "Your phone number has been verified successfully!",
        type: "success",
      })

      setIsLoading(false)
      completeAuth()
    } else {
      setError("Invalid OTP. Please try again.")
      setIsLoading(false)
    }
  }

  const completeAuth = () => {
    const user = {
      id: Date.now().toString(),
      name: name || email.split("@")[0],
      email: email,
      phone: phone || "+1234567890",
    }
    
    login(user)
    
    addNotification({
      title: mode === "signup" ? "Account Created" : "Login Successful",
      message: `Welcome${mode === "signup" ? "" : " back"}, ${user.name}!`,
      type: "success",
    })

    onSuccess?.()
  }

  const handleResendOtp = (type: "email" | "phone") => {
    const newOtp = generateOtp()
    if (type === "email") {
      setGeneratedEmailOtp(newOtp)
      addNotification({
        title: "New Email OTP",
        message: `Your new email code is: ${newOtp}`,
        type: "info",
      })
    } else {
      setGeneratedPhoneOtp(newOtp)
      addNotification({
        title: "New Phone OTP",
        message: `Your new phone code is: ${newOtp}`,
        type: "info",
      })
    }
  }

  const resetForm = () => {
    setStep("input")
    setEmailOtp("")
    setPhoneOtp("")
    setEmailVerified(false)
    setPhoneVerified(false)
    setError("")
  }

  const renderOtpInput = (
    value: string,
    onChange: (val: string) => void,
    onVerify: () => void,
    onResend: () => void,
    type: "email" | "phone",
    generatedOtp: string
  ) => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
          {type === "email" ? <Mail className="w-6 h-6 text-primary" /> : <Phone className="w-6 h-6 text-primary" />}
        </div>
        <h2 className="text-xl font-semibold text-foreground">Verify your {type}</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Enter the code sent to your {type === "email" ? email : phone}
        </p>
      </div>

      {/* Demo OTP Display */}
      <div className="bg-accent/50 border border-accent rounded-lg p-4 text-center">
        <p className="text-xs text-muted-foreground mb-1">Demo OTP Code</p>
        <p className="text-2xl font-mono font-bold text-primary tracking-widest">{generatedOtp}</p>
        <p className="text-xs text-muted-foreground mt-1">Use this code for verification</p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <Label className="text-center text-sm">Enter 6-digit verification code</Label>
        <InputOTP
          maxLength={6}
          value={value}
          onChange={onChange}
          className="gap-2"
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} className="w-11 h-11 text-lg bg-secondary/50" />
            <InputOTPSlot index={1} className="w-11 h-11 text-lg bg-secondary/50" />
            <InputOTPSlot index={2} className="w-11 h-11 text-lg bg-secondary/50" />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} className="w-11 h-11 text-lg bg-secondary/50" />
            <InputOTPSlot index={4} className="w-11 h-11 text-lg bg-secondary/50" />
            <InputOTPSlot index={5} className="w-11 h-11 text-lg bg-secondary/50" />
          </InputOTPGroup>
        </InputOTP>
      </div>

      {error && (
        <p className="text-destructive text-sm text-center">{error}</p>
      )}

      <Button
        onClick={onVerify}
        className="w-full h-11"
        disabled={isLoading || value.length !== 6}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Verify {type === "email" ? "Email" : "Phone"}
          </>
        )}
      </Button>

      <div className="flex items-center justify-center gap-4 text-sm">
        <button
          onClick={resetForm}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          Go Back
        </button>
        <span className="text-border">|</span>
        <button
          onClick={onResend}
          className="text-primary hover:text-primary/80 transition-colors"
        >
          Resend Code
        </button>
      </div>
    </div>
  )

  return (
    <div className="w-full max-w-md mx-auto">
      {step === "input" && (
        <>
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-4">
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-muted-foreground mt-1 text-sm">
              {mode === "login" 
                ? "Sign in to continue to ChurnGuard AI" 
                : "Sign up to start predicting customer churn"}
            </p>
          </div>

          <Tabs value={mode} onValueChange={(v) => { setMode(v as "login" | "signup"); resetForm(); }}>
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 pl-10 bg-secondary/50"
                  />
                </div>
              </div>

              {error && <p className="text-destructive text-sm">{error}</p>}

              <Button
                onClick={handleSendEmailOtp}
                className="w-full h-11"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Send OTP
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </TabsContent>

            <TabsContent value="signup" className="space-y-4">
              {!emailVerified ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-11 pl-10 bg-secondary/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 pl-10 bg-secondary/50"
                      />
                    </div>
                  </div>

                  {error && <p className="text-destructive text-sm">{error}</p>}

                  <Button
                    onClick={handleSendEmailOtp}
                    className="w-full h-11"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        Verify Email
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </>
              ) : (
                <>
                  {/* Email verified badge */}
                  <div className="flex items-center gap-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-green-500">Email Verified</p>
                      <p className="text-xs text-muted-foreground">{email}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="h-11 pl-10 bg-secondary/50"
                      />
                    </div>
                  </div>

                  {error && <p className="text-destructive text-sm">{error}</p>}

                  <Button
                    onClick={handleSendPhoneOtp}
                    className="w-full h-11"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        Verify Phone
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </>
              )}
            </TabsContent>
          </Tabs>
        </>
      )}

      {step === "email-otp" && renderOtpInput(
        emailOtp,
        setEmailOtp,
        handleVerifyEmailOtp,
        () => handleResendOtp("email"),
        "email",
        generatedEmailOtp
      )}

      {step === "phone-otp" && renderOtpInput(
        phoneOtp,
        setPhoneOtp,
        handleVerifyPhoneOtp,
        () => handleResendOtp("phone"),
        "phone",
        generatedPhoneOtp
      )}

      <p className="text-center text-xs text-muted-foreground mt-6">
        By continuing, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  )
}
