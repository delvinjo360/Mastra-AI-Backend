import { createTool } from "@mastra/core/tools";
import { z } from "zod";

// 1. Flight Search Tool
export const flightSearchTool = createTool({
  id: "search-flights",
  description: "Finds flight options based on origin, destination, and dates.",
  inputSchema: z.object({
    origin: z.string().describe("IATA code for origin city (e.g., JFK)"),
    destination: z
      .string()
      .describe("IATA code for destination city (e.g., LHR)"),
    departureDate: z.string().describe("YYYY-MM-DD format"),
    maxBudget: z.number().optional().describe("Maximum price in USD"),
  }),
  outputSchema: z.object({
    flights: z.array(
      z.object({
        airline: z.string(),
        price: z.number(),
        departureTime: z.string(),
      })
    ),
  }),
  execute: async ({ context }) => {
    // In a real app, call a flight API (e.g., Skyscanner/Amadeus) here
    console.log(`Searching flights to ${context.destination}...`);
    return {
      flights: [
        { airline: "MastraAir", price: 450, departureTime: "10:00 AM" },
        { airline: "BudgetFly", price: 320, departureTime: "06:00 AM" },
      ],
    };
  },
});

// 2. Hotel Search Tool
export const hotelSearchTool = createTool({
  id: "search-hotels",
  description: "Finds hotels in a specific city matching a budget.",
  inputSchema: z.object({
    city: z.string(),
    checkIn: z.string(),
    nights: z.number(),
    maxPricePerNight: z.number().optional(),
  }),
  execute: async ({ context }) => {
    return {
      hotels: [
        { name: "Grand Mastra Hotel", pricePerNight: 150, rating: 4.5 },
        { name: "Traveler Inn", pricePerNight: 80, rating: 3.8 },
      ],
    };
  },
});

// 3. Attractions Tool
export const attractionTool = createTool({
  id: "get-attractions",
  description: "Gets top tourist attractions for a location.",
  inputSchema: z.object({
    city: z.string(),
    interests: z
      .array(z.string())
      .optional()
      .describe("e.g., ['history', 'food']"),
  }),
  execute: async ({ context }) => {
    return {
      attractions: [
        { name: "National Museum", type: "history", cost: 20 },
        { name: "Central Park", type: "nature", cost: 0 },
      ],
    };
  },
});
