import React, { useState } from 'react'
import { Dumbbell, Target, Zap, TrendingUp, Clock, Activity } from 'lucide-react'

const Workouts = () => {
  const [selectedGoal, setSelectedGoal] = useState('muscle-gain')

  const workoutPlans = {
    'muscle-gain': {
      title: 'Muscle Building Workout Plan',
      description: '4-day split focusing on progressive overload and hypertrophy',
      weeks: '12 weeks',
      days: 4,
      sessions: [
        {
          day: 'Monday - Chest & Triceps',
          exercises: [
            { name: 'Barbell Bench Press', sets: '4 sets', reps: '8-10 reps', rest: '90 sec' },
            { name: 'Incline Dumbbell Press', sets: '3 sets', reps: '10-12 reps', rest: '60 sec' },
            { name: 'Cable Flyes', sets: '3 sets', reps: '12-15 reps', rest: '45 sec' },
            { name: 'Tricep Dips', sets: '3 sets', reps: '10-12 reps', rest: '60 sec' },
            { name: 'Overhead Tricep Extension', sets: '3 sets', reps: '12-15 reps', rest: '45 sec' },
            { name: 'Cable Tricep Pushdown', sets: '3 sets', reps: '15 reps', rest: '45 sec' },
          ]
        },
        {
          day: 'Wednesday - Back & Biceps',
          exercises: [
            { name: 'Deadlifts', sets: '4 sets', reps: '6-8 reps', rest: '120 sec' },
            { name: 'Pull-ups', sets: '3 sets', reps: '8-10 reps', rest: '90 sec' },
            { name: 'Barbell Rows', sets: '4 sets', reps: '8-10 reps', rest: '90 sec' },
            { name: 'Lat Pulldown', sets: '3 sets', reps: '10-12 reps', rest: '60 sec' },
            { name: 'Barbell Curls', sets: '3 sets', reps: '10-12 reps', rest: '60 sec' },
            { name: 'Hammer Curls', sets: '3 sets', reps: '12-15 reps', rest: '45 sec' },
          ]
        },
        {
          day: 'Friday - Legs',
          exercises: [
            { name: 'Barbell Squats', sets: '4 sets', reps: '8-10 reps', rest: '120 sec' },
            { name: 'Romanian Deadlifts', sets: '4 sets', reps: '10-12 reps', rest: '90 sec' },
            { name: 'Leg Press', sets: '3 sets', reps: '12-15 reps', rest: '90 sec' },
            { name: 'Walking Lunges', sets: '3 sets', reps: '12 steps each', rest: '60 sec' },
            { name: 'Leg Curls', sets: '3 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: 'Calf Raises', sets: '4 sets', reps: '15-20 reps', rest: '45 sec' },
          ]
        },
        {
          day: 'Saturday - Shoulders & Abs',
          exercises: [
            { name: 'Military Press', sets: '4 sets', reps: '8-10 reps', rest: '90 sec' },
            { name: 'Lateral Raises', sets: '4 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: 'Rear Delt Flyes', sets: '3 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: 'Face Pulls', sets: '3 sets', reps: '15 reps', rest: '45 sec' },
            { name: 'Hanging Leg Raises', sets: '3 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: 'Plank Hold', sets: '3 sets', reps: '60 sec', rest: '60 sec' },
          ]
        }
      ],
      tips: [
        'Progressive overload: Increase weight by 2.5-5lbs when you can complete all reps',
        'Eat in a caloric surplus (300-500 calories above maintenance)',
        'Aim for 0.8-1g of protein per lb of bodyweight daily',
        'Get 7-9 hours of sleep for optimal recovery',
        'Stay hydrated - drink at least 1 gallon of water daily'
      ]
    },
    'weight-loss': {
      title: 'Fat Loss Workout Plan',
      description: '5-day plan combining strength training and cardio for maximum fat burn',
      weeks: '8 weeks',
      days: 5,
      sessions: [
        {
          day: 'Monday - Full Body Strength',
          exercises: [
            { name: 'Goblet Squats', sets: '4 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: 'Dumbbell Bench Press', sets: '3 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: 'Bent Over Rows', sets: '3 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: 'Shoulder Press', sets: '3 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: 'Romanian Deadlifts', sets: '3 sets', reps: '12-15 reps', rest: '60 sec' },
            { name: '20 min Steady-State Cardio', sets: '1 set', reps: 'Moderate pace', rest: '' },
          ]
        },
        {
          day: 'Tuesday - HIIT Cardio',
          exercises: [
            { name: 'Jump Rope', sets: '8 rounds', reps: '30 sec work / 30 sec rest', rest: '' },
            { name: 'Burpees', sets: '5 rounds', reps: '20 sec work / 40 sec rest', rest: '' },
            { name: 'Mountain Climbers', sets: '5 rounds', reps: '30 sec work / 30 sec rest', rest: '' },
            { name: 'High Knees', sets: '5 rounds', reps: '30 sec work / 30 sec rest', rest: '' },
            { name: 'Rowing Machine', sets: '10 min', reps: 'HIIT: 30s sprint / 30s easy', rest: '' },
          ]
        },
        {
          day: 'Wednesday - Upper Body Circuit',
          exercises: [
            { name: 'Push-ups', sets: '4 sets', reps: '15-20 reps', rest: '45 sec' },
            { name: 'Dumbbell Rows', sets: '4 sets', reps: '15 reps', rest: '45 sec' },
            { name: 'Pike Push-ups', sets: '3 sets', reps: '12-15 reps', rest: '45 sec' },
            { name: 'Dumbbell Curls', sets: '3 sets', reps: '15 reps', rest: '45 sec' },
            { name: 'Tricep Dips', sets: '3 sets', reps: '15 reps', rest: '45 sec' },
            { name: 'Battle Ropes', sets: '4 rounds', reps: '30 sec work / 30 sec rest', rest: '' },
          ]
        },
        {
          day: 'Thursday - Lower Body + Abs',
          exercises: [
            { name: 'Bulgarian Split Squats', sets: '3 sets', reps: '12 each leg', rest: '60 sec' },
            { name: 'Leg Press', sets: '4 sets', reps: '15-20 reps', rest: '60 sec' },
            { name: 'Walking Lunges', sets: '3 sets', reps: '20 steps total', rest: '45 sec' },
            { name: 'Leg Curls', sets: '3 sets', reps: '15 reps', rest: '45 sec' },
            { name: 'Russian Twists', sets: '3 sets', reps: '30 reps', rest: '45 sec' },
            { name: 'Bicycle Crunches', sets: '3 sets', reps: '25 reps', rest: '45 sec' },
            { name: 'Incline Walk', sets: '15 min', reps: '12-15% incline', rest: '' },
          ]
        },
        {
          day: 'Saturday - Active Recovery/Cardio',
          exercises: [
            { name: '30-45 min Brisk Walk', sets: '1 set', reps: 'Zone 2 cardio', rest: '' },
            { name: 'Light Yoga or Stretching', sets: '20 min', reps: 'Focus on mobility', rest: '' },
            { name: 'Foam Rolling', sets: '10 min', reps: 'All major muscle groups', rest: '' },
          ]
        }
      ],
      tips: [
        'Create a caloric deficit of 300-500 calories below maintenance',
        'High protein intake (1g per lb bodyweight) to preserve muscle',
        'Do cardio 3-5x per week for 20-45 minutes',
        'Drink water before meals to increase satiety',
        'Track your food intake - what gets measured gets managed',
        'Prioritize sleep to regulate hunger hormones'
      ]
    }
  }

  const currentPlan = workoutPlans[selectedGoal]

  return (
    <div className="min-h-screen bg-gradient-to-b from-luxury-cream/30 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl sm:text-6xl mb-4">
            <span className="text-gradient">Workout Plans</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            AI-optimized training programs designed for your goals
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
            <Dumbbell className="w-5 h-5 inline mr-2" />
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
            <TrendingUp className="w-5 h-5 inline mr-2" />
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
            <div className="flex gap-4">
              <div className="text-center">
                <Clock className="w-6 h-6 mx-auto text-luxury-gold mb-1" />
                <p className="text-sm font-medium">{currentPlan.weeks}</p>
              </div>
              <div className="text-center">
                <Activity className="w-6 h-6 mx-auto text-luxury-gold mb-1" />
                <p className="text-sm font-medium">{currentPlan.days} days/week</p>
              </div>
            </div>
          </div>

          {/* Pro Tips */}
          <div className="bg-luxury-cream/30 rounded-lg p-6">
            <h3 className="font-medium mb-4 flex items-center">
              <Zap className="w-5 h-5 text-luxury-gold mr-2" />
              Pro Tips for Success
            </h3>
            <ul className="space-y-2">
              {currentPlan.tips.map((tip, idx) => (
                <li key={idx} className="text-sm text-gray-700 flex items-start">
                  <Target className="w-4 h-4 text-luxury-gold mr-2 mt-0.5 flex-shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Workout Sessions */}
        <div className="space-y-6">
          {currentPlan.sessions.map((session, idx) => (
            <div key={idx} className="luxury-card p-6">
              <h3 className="font-serif text-2xl mb-4 text-luxury-dark">{session.day}</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Exercise</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Sets</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Reps</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Rest</th>
                    </tr>
                  </thead>
                  <tbody>
                    {session.exercises.map((exercise, exerciseIdx) => (
                      <tr key={exerciseIdx} className="border-b border-gray-100 hover:bg-luxury-cream/20">
                        <td className="py-3 px-4">{exercise.name}</td>
                        <td className="py-3 px-4">{exercise.sets}</td>
                        <td className="py-3 px-4">{exercise.reps}</td>
                        <td className="py-3 px-4">{exercise.rest}</td>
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
            <h3 className="font-serif text-2xl mb-4">Ready to Start Your Transformation?</h3>
            <p className="text-gray-600 mb-6">
              Get a personalized workout plan with AI-powered adjustments based on your progress
            </p>
            <button className="btn-luxury">
              Get Your Custom Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Workouts
