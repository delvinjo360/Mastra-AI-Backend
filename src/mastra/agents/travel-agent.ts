import { Agent } from "@mastra/core/agent";
import {
  createFaithfulnessScorer,
  createAnswerRelevancyScorer,
} from "@mastra/evals/scorers/llm";
import {
  flightSearchTool,
  hotelSearchTool,
  attractionTool,
} from "../tools/travel-tools";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";

export const travelAgent = new Agent({
  name: "TravelPlanner",
  instructions: `
    You are an expert Travel Planner AI. 
    Your goal is to create a detailed day-by-day itinerary and a cost breakdown.
    
    1. ALWAYS check for flights and hotels first to establish the base cost.
    2. Use the 'get-attractions' tool to fill in activities.
    3. Strict Rule: Do not exceed the user's stated budget. If options are too expensive, warn the user.
    4. Provide the final output in Markdown format with a 'Budget Summary' section at the end.
  `,
  model: "google/gemini-2.5-pro",
  tools: {
    flightSearchTool,
    hotelSearchTool,
    attractionTool,
  },
  scorers: {
    // Check if the agent's output contradicts the tool data
    faithfulness: {
      scorer: createFaithfulnessScorer({ model: "google/gemini-2.5-pro" }),
      sampling: { type: "ratio", rate: 1.0 }, // Score 100% of responses in dev
    },
    // Check if the response actually answers the user's prompt
    relevance: {
      scorer: createAnswerRelevancyScorer({ model: "google/gemini-2.5-pro" }),
      sampling: { type: "ratio", rate: 0.5 },
    },
  },
  memory: new Memory({
    storage: new LibSQLStore({
      url: "file:../mastra.db", // path is relative to the .mastra/output directory
    }),
  }),
});
