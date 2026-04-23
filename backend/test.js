const { OpenAI } = require("openai");

const apiKey = process.env.HUGGINGFACE_API_KEY;

if (!apiKey) {
  console.error("Missing HUGGINGFACE_API_KEY environment variable.");
  process.exit(1);
}

const client = new OpenAI({
  baseURL: "https://router.huggingface.co/v1",
  apiKey,
});

async function testHF() {
  try {
    const completion = await client.chat.completions.create({
      model: "moonshotai/Kimi-K2-Instruct-0905",
      messages: [
        {
          role: "user",
          content: "Generate a list of 10 interesting facts about space.",
        },
      ],
    });

    console.log("API key is working.");
    console.log(completion.choices[0].message.content);
  } catch (error) {
    console.log("API key is not working.");

    if (error.status === 401) {
      console.log("Reason: Invalid API key");
    } else if (error.status === 429) {
      console.log("Reason: Rate limit / quota exceeded");
    } else {
      console.log("Full error:", error.message);
    }
  }
}

testHF();
