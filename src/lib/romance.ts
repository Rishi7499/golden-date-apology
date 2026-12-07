export function angerMood(value: number) {
  if (value <= 30) return { face: "🥰", message: "Okay, there's hope! My favorite Cutie is melting a little." };
  if (value <= 70) return { face: "🥺", message: "Fair enough, I deserve this. Let me make it up to you." };
  return { face: "😤", message: "Maximum anger detected! Deploying emergency hugs and treats immediately." };
}

export function safeDodge(width: number, height: number, buttonWidth: number, buttonHeight: number, randomX: number, randomY: number) {
  return { x: Math.max(0, width - buttonWidth) * Math.min(1, Math.max(0, randomX)), y: Math.max(0, height - buttonHeight) * Math.min(1, Math.max(0, randomY)) };
}

export function forgivenessScale(dodges: number) { return 1 + Math.min(dodges, 8) * 0.035; }

export const dodgePhrases = ["Nice try, Cutie!", "Button broken 😜", "Too slow!", "Not an option!", "Please? 🥺", "Error 404: Anger not found"];