import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true // Note: In production, use a backend proxy
})

export const getChatResponse = async (userMessage, context = '') => {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are LuxeFit AI, a premium fitness and wellness assistant. You provide personalized advice on:
- Workout routines and exercise form
- Nutrition and meal planning
- Wellness and mental health
- Recovery and rest strategies
- Goal setting and motivation

Be professional, encouraging, and provide evidence-based advice. ${context}`
        },
        {
          role: 'user',
          content: userMessage
        }
      ],
      model: 'llama3-8b-8192',
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 1,
      stream: false
    })

    return chatCompletion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.'
  } catch (error) {
    console.error('Groq API Error:', error)
    return 'I apologize, but I encountered an error. Please try again.'
  }
}

export const generateWorkoutPlan = async (userProfile) => {
  const prompt = `Create a personalized workout plan for someone with the following profile:
- Fitness Level: ${userProfile.fitnessLevel}
- Goals: ${userProfile.goals}
- Available Days: ${userProfile.daysPerWeek} days per week
- Equipment: ${userProfile.equipment}

Provide a detailed weekly plan with exercises, sets, reps, and rest periods.`

  return await getChatResponse(prompt)
}

export const generateMealPlan = async (userProfile) => {
  const prompt = `Create a personalized meal plan for someone with:
- Goal: ${userProfile.goal}
- Dietary Preferences: ${userProfile.diet}
- Calories Target: ${userProfile.calories} calories
- Meals per Day: ${userProfile.mealsPerDay}

Provide a detailed daily meal plan with recipes and macros.`

  return await getChatResponse(prompt)
}

export const analyzeProgress = async (workoutData, nutritionData) => {
  const prompt = `Analyze this fitness progress data and provide insights:
Workouts Completed: ${workoutData.count}
Average Duration: ${workoutData.avgDuration} minutes
Nutrition Compliance: ${nutritionData.compliance}%
Weight Change: ${nutritionData.weightChange} lbs

Provide actionable recommendations for improvement.`

  return await getChatResponse(prompt)
}
