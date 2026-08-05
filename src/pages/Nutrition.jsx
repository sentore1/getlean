import React, { useState } from 'react'
import { Apple, Flame, Target, ChefHat, Clock, UtensilsCrossed } from 'lucide-react'

const Nutrition = () => {
  const [selectedGoal, setSelectedGoal] = useState('muscle-gain')

  const mealPlans = {
    'muscle-gain': {
      title: 'Muscle Building Meal Plan',
      description: 'High protein, moderate carb plan for lean muscle growth',
      calories: 2800,
      protein: '200g',
      carbs: '350g',
      fats: '80g',
      meals: [
        {
          name: 'Breakfast (7:00 AM)',
          calories: 650,
          items: [
            { food: '4 whole eggs scrambled', protein: '24g', carbs: '2g', fats: '20g' },
            { food: '2 cups oatmeal with berries', protein: '10g', carbs: '54g', fats: '5g' },
            { food: '1 banana', protein: '1g', carbs: '27g', fats: '0g' },
            { food: '1 tbsp almond butter', protein: '4g', carbs: '3g', fats: '9g' },
          ]
        },
        {
          name: 'Mid-Morning Snack (10:00 AM)',
          calories: 380,
          items: [
            { food: 'Protein shake (whey)', protein: '30g', carbs: '5g', fats: '2g' },
            { food: '1 apple', protein: '0g', carbs: '25g', fats: '0g' },
            { food: '2 tbsp peanut butter', protein: '8g', carbs: '6g', fats: '16g' },
          ]
        },
        {
          name: 'Lunch (1:00 PM)',
          calories: 750,
          items: [
            { food: '8 oz grilled chicken breast', protein: '56g', carbs: '0g', fats: '8g' },
            { food: '2 cups brown rice', protein: '10g', carbs: '90g', fats: '3g' },
            { food: '2 cups mixed vegetables', protein: '4g', carbs: '20g', fats: '0g' },
            { food: '1 tbsp olive oil', protein: '0g', carbs: '0g', fats: '14g' },
          ]
        },
        {
          name: 'Pre-Workout (3:30 PM)',
          calories: 300,
          items: [
            { food: '1 cup Greek yogurt', protein: '20g', carbs: '20g', fats: '0g' },
            { food: '1 cup granola', protein: '6g', carbs: '50g', fats: '8g' },
            { food: '1 scoop protein powder', protein: '25g', carbs: '3g', fats: '1g' },
          ]
        },
        {
          name: 'Post-Workout (6:00 PM)',
          calories: 420,
          items: [
            { food: 'Protein shake (whey)', protein: '40g', carbs: '10g', fats: '2g' },
            { food: '1 large sweet potato', protein: '4g', carbs: '56g', fats: '0g' },
          ]
        },
        {
          name: 'Dinner (8:00 PM)',
          calories: 680,
          items: [
            { food: '8 oz salmon', protein: '46g', carbs: '0g', fats: '24g' },
            { food: '2 cups quinoa', protein: '16g', carbs: '70g', fats: '6g' },
            { food: 'Large salad with olive oil', protein: '3g', carbs: '15g', fats: '14g' },
          ]
        },
        {
          name: 'Before Bed (10:00 PM)',
          calories: 220,
          items: [
            { food: '1 cup cottage cheese', protein: '28g', carbs: '8g', fats: '5g' },
            { food: '1 oz almonds', protein: '6g', carbs: '6g', fats: '14g' },
          ]
        }
      ],
      tips: [
        'Eat every 2-3 hours to maintain anabolic state',
        'Drink 1 gallon of water daily',
        'Time your highest carb meals around workouts',
        'Supplement with creatine (5g daily) and protein powder',
        'Aim for whole food sources 80% of the time',
        'Track your calories and adjust based on weekly weight changes'
      ]
    },
    'weight-loss': {
      title: 'Fat Loss Meal Plan',
      description: 'High protein, moderate fat, lower carb plan for sustainable fat loss',
      calories: 1800,
      protein: '180g',
      carbs: '150g',
      fats: '60g',
      meals: [
        {
          name: 'Breakfast (7:00 AM)',
          calories: 380,
          items: [
            { food: '3 whole eggs + 2 egg whites', protein: '26g', carbs: '1g', fats: '15g' },
            { food: '1 cup spinach (cooked)', protein: '5g', carbs: '7g', fats: '0g' },
            { food: '1/2 cup oatmeal', protein: '5g', carbs: '27g', fats: '3g' },
            { food: '1/2 cup berries', protein: '1g', carbs: '11g', fats: '0g' },
          ]
        },
        {
          name: 'Mid-Morning Snack (10:00 AM)',
          calories: 200,
          items: [
            { food: '1 scoop protein powder in water', protein: '25g', carbs: '3g', fats: '1g' },
            { food: '1 small apple', protein: '0g', carbs: '15g', fats: '0g' },
          ]
        },
        {
          name: 'Lunch (1:00 PM)',
          calories: 450,
          items: [
            { food: '6 oz grilled chicken breast', protein: '42g', carbs: '0g', fats: '6g' },
            { food: '1/2 cup brown rice', protein: '3g', carbs: '23g', fats: '1g' },
            { food: '3 cups mixed greens', protein: '3g', carbs: '10g', fats: '0g' },
            { food: '1 tbsp olive oil + vinegar', protein: '0g', carbs: '1g', fats: '14g' },
          ]
        },
        {
          name: 'Afternoon Snack (4:00 PM)',
          calories: 180,
          items: [
            { food: '1 cup Greek yogurt (non-fat)', protein: '20g', carbs: '20g', fats: '0g' },
            { food: '10 almonds', protein: '3g', carbs: '3g', fats: '6g' },
          ]
        },
        {
          name: 'Dinner (7:00 PM)',
          calories: 480,
          items: [
            { food: '6 oz lean ground turkey', protein: '42g', carbs: '0g', fats: '12g' },
            { food: '2 cups cauliflower rice', protein: '4g', carbs: '10g', fats: '0g' },
            { food: '2 cups broccoli', protein: '6g', carbs: '20g', fats: '0g' },
            { food: '1/2 avocado', protein: '2g', carbs: '9g', fats: '15g' },
          ]
        },
        {
          name: 'Evening Snack (9:00 PM)',
          calories: 110,
          items: [
            { food: '1/2 cup cottage cheese', protein: '14g', carbs: '4g', fats: '2g' },
            { food: '5 baby carrots', protein: '0g', carbs: '5g', fats: '0g' },
          ]
        }
      ],
      tips: [
        'Drink 16oz water before each meal to increase fullness',
        'Prioritize protein at every meal (30g+ per meal)',
        'Save carbs for breakfast and post-workout',
        'Fill half your plate with vegetables',
        'Use smaller plates to control portion sizes',
        'Plan and prep meals on Sunday for the week',
        'Track everything - even small bites add up',
        'Allow one flexible meal per week to stay sane'
      ]
    }
  }

  const currentPlan = mealPlans[selectedGoal]

  return (
    <div className="min-h-screen bg-gradient-to-b from-luxury-cream/30 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl sm:text-6xl mb-4">
            <span className="text-gradient">Nutrition Plans</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Science-backed meal plans optimized for your fitness goals
          </p>
        </div>

        {/* Goal Selection */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setSelectedGoal('muscle-gain')}
            className={`px-8 py-4 rounded-lg font-medium transition-all ${
              selectedGoal === 'muscle-gain'
                ? 'bg-luxury-gold text-white shadow-lg'
                : 'bg-white text-gray-700 hover:shadow-md'
            }`}
          >
            <ChefHat className="w-5 h-5 inline mr-2" />
            Build Muscle
          </button>
          <button
            onClick={() => setSelectedGoal('weight-loss')}
            className={`px-8 py-4 rounded-lg font-medium transition-all ${
              selectedGoal === 'weight-loss'
                ? 'bg-luxury-gold text-white shadow-lg'
                : 'bg-white text-gray-700 hover:shadow-md'
            }`}
          >
            <Flame className="w-5 h-5 inline mr-2" />
            Lose Weight
          </button>
        </div>

        {/* Plan Overview */}
        <div className="luxury-card p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="font-serif text-3xl mb-2">{currentPlan.title}</h2>
              <p className="text-gray-600">{currentPlan.description}</p>
            </div>
          </div>

          {/* Macros */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-luxury-cream/30 rounded-lg p-4 text-center">
              <Flame className="w-6 h-6 mx-auto text-luxury-gold mb-2" />
              <p className="text-2xl font-bold text-luxury-dark">{currentPlan.calories}</p>
              <p className="text-sm text-gray-600">Calories</p>
            </div>
            <div className="bg-luxury-cream/30 rounded-lg p-4 text-center">
              <UtensilsCrossed className="w-6 h-6 mx-auto text-luxury-gold mb-2" />
              <p className="text-2xl font-bold text-luxury-dark">{currentPlan.protein}</p>
              <p className="text-sm text-gray-600">Protein</p>
            </div>
            <div className="bg-luxury-cream/30 rounded-lg p-4 text-center">
              <Apple className="w-6 h-6 mx-auto text-luxury-gold mb-2" />
              <p className="text-2xl font-bold text-luxury-dark">{currentPlan.carbs}</p>
              <p className="text-sm text-gray-600">Carbs</p>
            </div>
            <div className="bg-luxury-cream/30 rounded-lg p-4 text-center">
              <Target className="w-6 h-6 mx-auto text-luxury-gold mb-2" />
              <p className="text-2xl font-bold text-luxury-dark">{currentPlan.fats}</p>
              <p className="text-sm text-gray-600">Fats</p>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-luxury-cream/30 rounded-lg p-6">
            <h3 className="font-medium mb-4 flex items-center">
              <Target className="w-5 h-5 text-luxury-gold mr-2" />
              Nutrition Tips for Success
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentPlan.tips.map((tip, idx) => (
                <li key={idx} className="text-sm text-gray-700 flex items-start">
                  <span className="text-luxury-gold mr-2">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Daily Meal Plan */}
        <div className="space-y-6">
          {currentPlan.meals.map((meal, idx) => (
            <div key={idx} className="luxury-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-2xl text-luxury-dark flex items-center">
                  <Clock className="w-6 h-6 mr-2 text-luxury-gold" />
                  {meal.name}
                </h3>
                <span className="text-lg font-medium text-luxury-gold">{meal.calories} cal</span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Food</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Protein</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Carbs</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Fats</th>
                    </tr>
                  </thead>
                  <tbody>
                    {meal.items.map((item, itemIdx) => (
                      <tr key={itemIdx} className="border-b border-gray-100 hover:bg-luxury-cream/20">
                        <td className="py-3 px-4">{item.food}</td>
                        <td className="py-3 px-4">{item.protein}</td>
                        <td className="py-3 px-4">{item.carbs}</td>
                        <td className="py-3 px-4">{item.fats}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="luxury-card p-8 bg-gradient-to-r from-luxury-gold/10 to-luxury-brown/10">
            <h3 className="font-serif text-2xl mb-4">Ready for Your Custom Meal Plan?</h3>
            <p className="text-gray-600 mb-6">
              Get AI-personalized nutrition based on your preferences, goals, and dietary restrictions
            </p>
            <button className="btn-luxury">
              Create My Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Nutrition
