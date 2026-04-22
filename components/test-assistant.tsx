"use client"

import { useEffect } from "react"
import { Bot } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TestAssistant() {
  useEffect(() => {
    console.log("TestAssistant component mounted")
  }, [])

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <Button className="bg-red-500 hover:bg-red-600" onClick={() => alert("AI Assistant test button clicked!")}>
        <Bot className="h-4 w-4 mr-2" />
        Test Assistant
      </Button>
    </div>
  )
}
