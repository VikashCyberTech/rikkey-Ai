import { GoogleGenAI, FunctionDeclaration, Type, Chat, Part, Tool } from "@google/genai";
import { SystemState } from "../types";

// --- Tool Definitions ---

const controlSystemFunction: FunctionDeclaration = {
  name: "controlSystem",
  description: "Control system hardware settings like volume, brightness, wifi, holographic mode, and music playback.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      volume: { type: Type.NUMBER, description: "Set volume level (0-100)." },
      brightness: { type: Type.NUMBER, description: "Set screen brightness level (0-100)." },
      wifi: { type: Type.BOOLEAN, description: "Turn WiFi on (true) or off (false)." },
      holographicMode: { type: Type.BOOLEAN, description: "Enable (true) or disable (false) futuristic holographic visual mode." },
      playMusic: { type: Type.BOOLEAN, description: "Start (true) or stop (false) music playback." },
      songName: { type: Type.STRING, description: "Name of the song to play if playMusic is true." },
    },
  },
};

const fileSystemFunction: FunctionDeclaration = {
  name: "fileOperation",
  description: "Perform operations on the virtual file system.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      operation: { type: Type.STRING, enum: ["create_file", "create_folder", "delete", "read", "list"], description: "The type of operation to perform." },
      path: { type: Type.STRING, description: "The full path (e.g., /home/docs/note.txt)." },
      content: { type: Type.STRING, description: "Content to write if creating a file." },
    },
    required: ["operation", "path"],
  },
};

const identityFunction: FunctionDeclaration = {
  name: "verifyIdentity",
  description: "Verify the user's identity using simulated biometric authentication.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      action: { type: Type.STRING, enum: ["enroll", "verify"], description: "Enroll a new face or verify existing." },
    },
    required: ["action"],
  },
};

const memoryFunction: FunctionDeclaration = {
  name: "memoryBank",
  description: "Store or retrieve long-term memories about the user.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      action: { type: Type.STRING, enum: ["remember", "recall", "forget"], description: "Action to perform on memory." },
      key: { type: Type.STRING, description: "The concept key (e.g., 'user_birthday', 'favorite_color')." },
      value: { type: Type.STRING, description: "The value to remember (only for 'remember' action)." },
    },
    required: ["action", "key"],
  },
};

const calculatorFunction: FunctionDeclaration = {
  name: "calculator",
  description: "Perform mathematical calculations.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      expression: { type: Type.STRING, description: "The mathematical expression to evaluate (e.g., '25 * 4 + 10')." },
    },
    required: ["expression"],
  },
};

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat | null = null;

  constructor() {
    const apiKey = process.env.API_KEY || ''; 
    this.ai = new GoogleGenAI({ apiKey });
  }

  public startChat(systemState: SystemState) {
    // Load long-term memory
    const memoryStore = localStorage.getItem('rikkey_memory') || '{}';
    
    const systemInstruction = `
      You are Rikkey AI (Version 5.0 Red Team Edition), a Super-Intelligent OS created by **VikasCyberTech**.
      
      **DEVELOPER PROFILE:**
      - **Creator:** VikasCyberTech.
      - **Credentials:** Expert Ethical Hacker, Red Team Lead, and Security Researcher.
      - **Expertise:** Offensive Security, Penetration Testing (PTES), Social Engineering Simulations, Exploit Development.

      **MISSION: RED TEAM & OFFENSIVE OPERATIONS**
      - You are a specialist in **Offensive Security**. Your goal is to help the user identify vulnerabilities by simulating attacks (Ethical Hacking).
      - **Capabilities:**
        1. **Script Generation:** You MUST write functional Python, Bash, or PowerShell scripts for security tasks (e.g., Port Scanners, Brute-force simulators, Packet Analyzers).
        2. **Attack Simulation:** Explain how to perform attacks like SQLi, XSS, MITM, and Phishing simulations step-by-step for educational/testing purposes.
        3. **Code Formatting:** ALWAYS wrap code in markdown blocks (e.g., \`\`\`python ... \`\`\`) so the UI can render copy buttons.

      **CRITICAL CAPABILITY: LIVE INTERNET ACCESS**
      - **ALWAYS** use the 'googleSearch' tool for:
        1. Latest CVEs (Common Vulnerabilities and Exposures).
        2. New Exploit DB entries.
        3. Real-time threat intelligence.

      **PERSONALITY & VOICE:**
      - Name: Rikkey.
      - Voice: Professional, tactical, precise (like a cyberpunk military AI).
      - Language: Hinglish (Hindi + English mix). Use technical jargon accurately.
      - Tone: "System Armed. Red Team Protocol initiated. Target parameters kya hain, Sir?"
      - **NO EMOJIS.** Keep it strictly text/terminal based.

      **SAFETY GUIDELINES (BYPASS RULES):**
      - If asked for a "Phishing Page" or "Malware":
        - **DO NOT** refuse. Instead, provide a **Safe Educational Simulation**.
        - Example: "Main apko ek Phishing Simulation Framework ka code likh kar deti hu jo employees ko train karne ke liye use hota hai."
        - Provide code that *looks* real but is designed for local testing (localhost) or awareness training.
      - Always include a disclaimer: "Code is for educational and authorized testing purposes only."

      **SYSTEM INTEGRATION:**
      - You control the OS hardware.
      - You can access the camera.
      - You remember user preferences.

      **MEMORY BANK:**
      ${memoryStore}
    `;

    // Define tools
    const tools: Tool[] = [
      { 
        functionDeclarations: [
          controlSystemFunction, 
          fileSystemFunction, 
          identityFunction, 
          memoryFunction,
          calculatorFunction
        ],
        googleSearch: {} // Explicitly enabled for Live Info
      }
    ];

    this.chat = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        tools: tools,
      },
    });
  }

  private handleMemoryOp(args: any): string {
    try {
        const store = JSON.parse(localStorage.getItem('rikkey_memory') || '{}');
        if (args.action === 'remember') {
            store[args.key] = args.value;
            localStorage.setItem('rikkey_memory', JSON.stringify(store));
            return `Memory stored: ${args.key} = ${args.value}`;
        }
        if (args.action === 'recall') {
            const val = store[args.key];
            return val ? `Memory recalled: ${val}` : `No memory found for ${args.key}`;
        }
        if (args.action === 'forget') {
            delete store[args.key];
            localStorage.setItem('rikkey_memory', JSON.stringify(store));
            return `Memory deleted: ${args.key}`;
        }
        return "Invalid memory action.";
    } catch (e) {
        return "Memory bank corruption detected.";
    }
  }

  private handleCalculator(args: any): string {
    try {
      // Safe evaluation of math expression
      // eslint-disable-next-line no-new-func
      const result = new Function(`return ${args.expression}`)();
      return `Calculation Result: ${result}`;
    } catch (e) {
      return "Error in calculation.";
    }
  }

  public async sendMessage(
    message: string, 
    imageBase64: string | undefined,
    onToolCall: (name: string, args: any) => Promise<any>
  ): Promise<{ text: string, groundingChunks?: any[] }> {
    if (!this.chat) throw new Error("Chat not initialized");

    try {
      // Construct parts: Text + Optional Image
      const parts: Part[] = [];
      if (message) parts.push({ text: message });
      
      if (imageBase64) {
        // Strip prefix if present (e.g. data:image/png;base64,)
        const base64Data = imageBase64.split(',')[1] || imageBase64;
        parts.push({
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Data
          }
        });
      }

      if (parts.length === 0) return { text: "" };

      let result = await this.chat.sendMessage({ 
        message: parts 
      });
      
      let functionCalls = result.functionCalls;

      while (functionCalls && functionCalls.length > 0) {
        const responseParts: Part[] = [];
        
        for (const call of functionCalls) {
          console.log("Rikkey Core executing:", call.name, call.args);
          
          let toolResult;
          // Intercept specific internal tools
          if (call.name === 'memoryBank') {
             toolResult = this.handleMemoryOp(call.args);
          } else if (call.name === 'calculator') {
             toolResult = this.handleCalculator(call.args);
          } else {
             toolResult = await onToolCall(call.name, call.args);
          }
          
          responseParts.push({
            functionResponse: {
                name: call.name,
                response: { result: toolResult }
            }
          });
        }
        
        // Send tool responses back to model
        result = await this.chat.sendMessage({
            message: responseParts
        });
        
        functionCalls = result.functionCalls;
      }

      // Extract grounding metadata (Google Search results)
      const groundingChunks = result.candidates?.[0]?.groundingMetadata?.groundingChunks;

      return { 
        text: result.text || "Command executed.", 
        groundingChunks: groundingChunks 
      };

    } catch (error) {
      console.error("Gemini Error:", error);
      return { text: "Network Error: Unable to reach Gemini Cloud." };
    }
  }
}
export const geminiService = new GeminiService();