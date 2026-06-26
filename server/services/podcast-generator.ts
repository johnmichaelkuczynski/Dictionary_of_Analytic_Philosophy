import type { AIModel } from "@shared/schema";
import OpenAI from "openai";
import Anthropic from '@anthropic-ai/sdk';

function getOpenAI() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "" });
}

function getAnthropic() {
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY_ENV_VAR || "" });
}

export async function generatePodcastScript(
  sourceText: string, 
  model: AIModel, 
  customInstructions?: string
): Promise<string> {
  // Limit source text to first 3000 words for manageable podcast length
  const words = sourceText.split(/\s+/);
  const limitedText = words.slice(0, 3000).join(' ');

  let prompt: string;

  if (customInstructions) {
    prompt = `Create a podcast-style script based on the following text using these custom instructions: ${customInstructions}

Write in a conversational, engaging podcast style suitable for audio narration. Use clear transitions between sections. For mathematical expressions, use natural language descriptions that read well aloud (e.g., "x squared" instead of notation).

Text to analyze:
${limitedText}`;
  } else {
    prompt = `Create a podcast-style script based on the following text. Follow this exact structure:

PART 1: BRIEF SUMMARY
Provide a concise 2-3 paragraph summary of the main ideas and arguments in the text.

PART 2: STRENGTHS AND WEAKNESSES
Discuss 2-3 key strengths of this work and 2-3 potential weaknesses or limitations.

PART 3: READER BENEFITS AND CHALLENGES
Explain what readers might gain from engaging with this text and what they may find difficult or challenging.

PART 4: FIVE REPRESENTATIVE QUOTATIONS
Select and present five high-quality, representative quotations from the text that capture its essence. Introduce each quote with context.

Write in a conversational, engaging podcast style suitable for audio narration. Use clear transitions between sections. For mathematical expressions, use natural language descriptions that read well aloud (e.g., "x squared" instead of notation).

Text to analyze:
${limitedText}`;
  }

  console.log('Generating podcast script with model:', model);
  console.log('Custom instructions:', customInstructions || 'None (using default format)');
  console.log('Source text length:', limitedText.length, 'characters');

  try {
    const script = await generatePodcastAIResponse(model, prompt);
    console.log('Raw script generated, length:', script.length);
    const cleanedScript = cleanScriptForAudio(script);
    console.log('Cleaned script length:', cleanedScript.length);
    return cleanedScript;
  } catch (error) {
    console.error('Error generating podcast script:', error);
    throw new Error('Failed to generate podcast script');
  }
}

async function generatePodcastAIResponse(model: AIModel, prompt: string): Promise<string> {
  console.log(`Generating podcast script with ${model} model...`);
  
  try {
    let result: string;
    switch (model) {
      case "openai":
        result = await generateOpenAIPodcastResponse(prompt);
        break;
      case "anthropic":
        result = await generateAnthropicPodcastResponse(prompt);
        break;
      case "perplexity":
        result = await generatePerplexityPodcastResponse(prompt);
        break;
      case "deepseek":
      default:
        result = await generateDeepSeekPodcastResponse(prompt);
        break;
    }
    
    console.log(`Successfully generated ${result.length} characters with ${model}`);
    return result;
  } catch (error) {
    console.error(`Error with ${model}:`, error);
    
    // Fallback to OpenAI if other models fail
    if (model !== "openai") {
      console.log("Attempting OpenAI fallback...");
      try {
        const fallbackResult = await generateOpenAIPodcastResponse(prompt);
        console.log(`Fallback successful: ${fallbackResult.length} characters`);
        return fallbackResult;
      } catch (fallbackError) {
        console.error("OpenAI fallback also failed:", fallbackError);
      }
    }
    
    throw new Error(`Failed to generate podcast script: ${error instanceof Error ? error.message : String(error)}`);
  }
}

async function generateOpenAIPodcastResponse(prompt: string): Promise<string> {
  const response = await getOpenAI().chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are an expert podcast script writer. Create engaging, conversational content suitable for audio narration. IMPORTANT: Write ONLY the spoken content with no stage directions, music cues, sound effects, or bracketed instructions. Start directly with natural speech suitable for text-to-speech conversion." },
      { role: "user", content: prompt }
    ],
    max_tokens: 2000, // Increased for full podcast scripts
    temperature: 0.7,
  });

  return response.choices[0].message.content || "Failed to generate podcast script.";
}

async function generateAnthropicPodcastResponse(prompt: string): Promise<string> {
  const response = await getAnthropic().messages.create({
    model: "claude-sonnet-4-20250514",
    system: "You are an expert podcast script writer. Create engaging, conversational content suitable for audio narration. IMPORTANT: Write ONLY the spoken content with no stage directions, music cues, sound effects, or bracketed instructions. Start directly with natural speech suitable for text-to-speech conversion.",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 2000, // Increased for full podcast scripts
  });

  const textContent = response.content[0];
  return (textContent.type === 'text' ? textContent.text : "Failed to generate podcast script.");
}

async function generatePerplexityPodcastResponse(prompt: string): Promise<string> {
  const response = await fetch("https://api.perplexity.ai/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.PERPLEXITY_API_KEY || process.env.PERPLEXITY_API_KEY_ENV_VAR || ""}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.1-sonar-small-128k-online",
      messages: [
        { role: "system", content: "You are an expert podcast script writer. Create engaging, conversational content suitable for audio narration. IMPORTANT: Write ONLY the spoken content with no stage directions, music cues, sound effects, or bracketed instructions. Start directly with natural speech suitable for text-to-speech conversion." },
        { role: "user", content: prompt }
      ],
      max_tokens: 2000, // Increased for full podcast scripts
      temperature: 0.7,
      stream: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Perplexity API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content || "Failed to generate podcast script.";
}

async function generateDeepSeekPodcastResponse(prompt: string): Promise<string> {
  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY || process.env.DEEPSEEK_API_KEY_ENV_VAR || ""}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert podcast script writer. Create engaging, conversational content suitable for audio narration. IMPORTANT: Write ONLY the spoken content with no stage directions, music cues, sound effects, or bracketed instructions. Start directly with natural speech suitable for text-to-speech conversion." },
        { role: "user", content: prompt }
      ],
      max_tokens: 2000, // Increased for full podcast scripts
      temperature: 0.7,
      stream: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`DeepSeek API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content || "Failed to generate podcast script.";
}

function cleanScriptForAudio(script: string): string {
  return script
    // Remove markdown formatting
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/#{1,6}\s*/g, '')
    // Remove stage directions and formatting artifacts
    .replace(/\[INTRO MUSIC FADES IN\]/gi, '')
    .replace(/\[OUTRO MUSIC FADES IN\]/gi, '')
    .replace(/\[.*?MUSIC.*?\]/gi, '')
    .replace(/\[.*?SOUND.*?\]/gi, '')
    .replace(/\[.*?FADE.*?\]/gi, '')
    .replace(/\[.*?AUDIO.*?\]/gi, '')
    .replace(/intro music fades i n post/gi, '')
    .replace(/\[.*?\]/g, '')
    // Clean up quotes and formatting
    .replace(/"/g, '"')
    .replace(/'/g, "'")
    // Remove excessive whitespace
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\s{2,}/g, ' ')
    .trim();
}