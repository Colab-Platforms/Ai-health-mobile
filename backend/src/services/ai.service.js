const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1'
});

exports.analyzeReport = async (imageUrl, reportType) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-exp:free",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this ${reportType} medical report. Provide:
1. Summary of findings
2. List all parameters with values, units, and status (low/normal/high)
3. Health recommendations
4. Diet suggestions for improving any abnormal values
5. Natural food-based supplements that could help
6. Overall health score (0-100)

Format the response as JSON.`
            },
            {
              type: "image_url",
              image_url: { url: imageUrl }
            }
          ]
        }
      ],
      max_tokens: 1500
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('AI Analysis Error:', error);
    throw new Error('Failed to analyze report');
  }
};

exports.analyzeMeal = async (imageUrl, description) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-exp:free",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this meal image${description ? ` (${description})` : ''}. Provide:
1. List of food items identified
2. Estimated portion sizes
3. Nutritional breakdown (calories, protein, carbs, fats, fiber, sugar)
4. Health score (0-100)
5. Suggestions for improvement

Format the response as JSON.`
            },
            {
              type: "image_url",
              image_url: { url: imageUrl }
            }
          ]
        }
      ],
      max_tokens: 1000
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Meal Analysis Error:', error);
    throw new Error('Failed to analyze meal');
  }
};
