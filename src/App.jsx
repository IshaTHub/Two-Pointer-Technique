import React, { useState } from 'react';
import { ChevronRight, CheckCircle, AlertCircle, Code, Brain, Target } from 'lucide-react';
import './App.css';
const TwoPointerPractice = () => {
  const [currentProblem, setCurrentProblem] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');

  const problems = [
    {
      id: 1,
      title: "Two Sum (Sorted Array)",
      difficulty: "Easy",
      description: "Given a sorted array and target sum, find two numbers that add up to the target.",
      example: "Input: [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
      pattern: "Opposite Direction",
      hint: "Use left and right pointers. If sum is too small, move left pointer. If too large, move right pointer.",
      solution: `function twoSum(nums, target) {
    let left = 0;
    let right = nums.length - 1;
    
    while (left < right) {
        const sum = nums[left] + nums[right];
        
        if (sum === target) {
            return [left, right];
        } else if (sum < target) {
            left++;  // Need larger sum
        } else {
            right--; // Need smaller sum
        }
    }
    
    return [];
}`,
      explanation: "We use opposite direction pointers because the array is sorted. When sum is too small, we need a larger number (move left pointer right). When sum is too large, we need a smaller number (move right pointer left)."
    },
    {
      id: 2,
      title: "Remove Duplicates",
      difficulty: "Easy",
      description: "Remove duplicates from sorted array in-place and return new length.",
      example: "Input: [1, 1, 2, 2, 3]\nOutput: 3 (array becomes [1, 2, 3, ?, ?])",
      pattern: "Fast & Slow",
      hint: "Use slow pointer for unique elements, fast pointer to scan array.",
      solution: `function removeDuplicates(nums) {
    if (nums.length <= 1) return nums.length;
    
    let slow = 0; // Points to last unique element
    
    for (let fast = 1; fast < nums.length; fast++) {
        if (nums[fast] !== nums[slow]) {
            slow++;
            nums[slow] = nums[fast];
        }
    }
    
    return slow + 1;
}`,
      explanation: "Slow pointer tracks the position for the next unique element. Fast pointer scans through the array. When we find a new unique element, we move it to the slow pointer position."
    },
    {
      id: 3,
      title: "Container With Most Water",
      difficulty: "Medium",
      description: "Find two lines that together with x-axis forms container holding most water.",
      example: "Input: [1,8,6,2,5,4,8,3,7]\nOutput: 49",
      pattern: "Opposite Direction",
      hint: "Start with widest container. Move the pointer with smaller height inward.",
      solution: `function maxArea(height) {
    let left = 0;
    let right = height.length - 1;
    let maxWater = 0;
    
    while (left < right) {
        const width = right - left;
        const water = width * Math.min(height[left], height[right]);
        maxWater = Math.max(maxWater, water);
        
        // Move pointer with smaller height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxWater;
}`,
      explanation: "We always move the pointer with the smaller height because moving the taller one won't increase the water area (area is limited by the shorter line)."
    },
    {
      id: 4,
      title: "Valid Palindrome",
      difficulty: "Easy",
      description: "Check if a string is a palindrome, ignoring non-alphanumeric characters.",
      example: "Input: 'A man, a plan, a canal: Panama'\nOutput: true",
      pattern: "Opposite Direction",
      hint: "Use two pointers from ends, skip non-alphanumeric characters.",
      solution: `function isPalindrome(s) {
    let left = 0;
    let right = s.length - 1;
    
    while (left < right) {
        // Skip non-alphanumeric from left
        while (left < right && !isAlphanumeric(s[left])) {
            left++;
        }
        
        // Skip non-alphanumeric from right
        while (left < right && !isAlphanumeric(s[right])) {
            right--;
        }
        
        // Compare characters (case-insensitive)
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }
        
        left++;
        right--;
    }
    
    return true;
}

function isAlphanumeric(char) {
    return /[a-zA-Z0-9]/.test(char);
}`,
      explanation: "We compare characters from both ends while skipping invalid characters. The key insight is to move inward only after finding valid characters to compare."
    },
    {
      id: 5,
      title: "Maximum Subarray Sum (Fixed Size)",
      difficulty: "Easy",
      description: "Find maximum sum of subarray of size k.",
      example: "Input: [1, 4, 2, 10, 23, 3, 1, 0, 20], k = 4\nOutput: 39",
      pattern: "Sliding Window",
      hint: "Calculate first window sum, then slide by removing left element and adding right element.",
      solution: `function maxSumSubarray(nums, k) {
    if (nums.length < k) return -1;
    
    // Calculate sum of first window
    let windowSum = 0;
    for (let i = 0; i < k; i++) {
        windowSum += nums[i];
    }
    
    let maxSum = windowSum;
    
    // Slide window: remove left, add right
    for (let right = k; right < nums.length; right++) {
        windowSum = windowSum - nums[right - k] + nums[right];
        maxSum = Math.max(maxSum, windowSum);
    }
    
    return maxSum;
}`,
      explanation: "This is a sliding window problem. We maintain a window of size k and slide it across the array. Instead of recalculating sum each time, we remove the leftmost element and add the new rightmost element."
    }
  ];

  const currentProb = problems[currentProblem];

  const nextProblem = () => {
    setCurrentProblem((prev) => (prev + 1) % problems.length);
    setShowSolution(false);
    setUserAnswer('');
  };

  const prevProblem = () => {
    setCurrentProblem((prev) => (prev - 1 + problems.length) % problems.length);
    setShowSolution(false);
    setUserAnswer('');
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-orange-600 bg-orange-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPatternColor = (pattern) => {
    switch (pattern) {
      case 'Opposite Direction': return 'text-blue-600 bg-blue-100';
      case 'Fast & Slow': return 'text-purple-600 bg-purple-100';
      case 'Sliding Window': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Two Pointer Technique Practice</h1>
        <p className="text-gray-600">Master the patterns through interactive problems</p>
      </div>

      {/* Problem Navigation */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={prevProblem}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          ← Previous
        </button>

        <div className="text-center">
          <span className="text-sm text-gray-500">Problem {currentProblem + 1} of {problems.length}</span>
          <div className="flex space-x-2 mt-1">
            {problems.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${index === currentProblem ? 'bg-blue-500' : 'bg-gray-200'
                  }`}
              />
            ))}
          </div>
        </div>

        <button
          onClick={nextProblem}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Next →
        </button>
      </div>

      {/* Problem Details */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">{currentProb.title}</h2>
          <div className="flex space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(currentProb.difficulty)}`}>
              {currentProb.difficulty}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPatternColor(currentProb.pattern)}`}>
              {currentProb.pattern}
            </span>
          </div>
        </div>

        <p className="text-gray-700 mb-4">{currentProb.description}</p>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h4 className="font-medium text-gray-900 mb-2">Example:</h4>
          <pre className="text-sm text-gray-700 font-mono">{currentProb.example}</pre>
        </div>
      </div>

      {/* Hint Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start">
          <Brain className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-blue-900 mb-1">Hint:</h4>
            <p className="text-blue-800 text-sm">{currentProb.hint}</p>
          </div>
        </div>
      </div>

      {/* User Input Section */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-3">Try to solve it yourself:</h3>
        <textarea
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Write your solution here..."
          className="w-full h-40 p-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Solution Toggle */}
      <div className="text-center mb-6">
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center mx-auto"
        >
          <Code className="w-4 h-4 mr-2" />
          {showSolution ? 'Hide Solution' : 'Show Solution'}
        </button>
      </div>

      {/* Solution Section */}
      {showSolution && (
        <div className="space-y-6">
          <div className="bg-gray-900 rounded-lg p-4">
            <h4 className="text-white font-medium mb-3 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Solution:
            </h4>
            <pre className="text-green-400 text-sm overflow-x-auto">
              <code>{currentProb.solution}</code>
            </pre>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start">
              <Target className="w-5 h-5 text-yellow-600 mr-2 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-yellow-900 mb-1">Why This Works:</h4>
                <p className="text-yellow-800 text-sm">{currentProb.explanation}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progress Indicator */}
      <div className="mt-8 bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Progress: {currentProblem + 1}/{problems.length} problems</span>
          <span>Keep practicing to master the patterns!</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentProblem + 1) / problems.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TwoPointerPractice;