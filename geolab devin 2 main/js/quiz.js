// GeoLab Quiz System
// Handles quiz creation, rendering, and scoring

import Storage from './storage.js';
import { renderContent, showToast } from './ui.js';

export const QUIZ_DATA = {
    'c6-ch1-quiz': {
        title: 'Knowing Our Numbers - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'What is the place value of 5 in the number 3567?',
                options: ['5', '50', '500', '5000'],
                correct: 1,
                explanation: '5 is in the hundreds place, so its value is 5 × 100 = 500'
            },
            {
                type: 'mcq',
                question: 'Which number is greater: 4567 or 4657?',
                options: ['4567', '4657', 'Both are equal', 'Cannot determine'],
                correct: 1,
                explanation: 'Comparing digit by digit from left: 4=4, then 5<6, so 4657 is greater'
            },
            {
                type: 'true-false',
                question: 'The Roman numeral for 10 is X.',
                correct: true,
                explanation: 'Yes, X represents 10 in Roman numerals.'
            },
            {
                type: 'fill-blank',
                question: 'The place value of 0 in the number 1056 is ____.',
                answer: '0',
                explanation: '0 in any place has a value of 0.'
            },
            {
                type: 'mcq',
                question: 'What is 1 lakh equal to?',
                options: ['1000', '10000', '100000', '1000000'],
                correct: 2,
                explanation: '1 lakh = 100,000 (one hundred thousand)'
            }
        ]
    },
    'c6-ch2-quiz': {
        title: 'Whole Numbers - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'Which is the smallest whole number?',
                options: ['0', '1', '-1', 'There is no smallest'],
                correct: 0,
                explanation: '0 is the smallest whole number.'
            },
            {
                type: 'mcq',
                question: 'What is the successor of 99?',
                options: ['98', '100', '99', '101'],
                correct: 1,
                explanation: 'The successor of 99 is 99 + 1 = 100.'
            },
            {
                type: 'true-false',
                question: 'All natural numbers are whole numbers.',
                correct: true,
                explanation: 'Yes, natural numbers (1, 2, 3...) are a subset of whole numbers (0, 1, 2, 3...).'
            },
            {
                type: 'mcq',
                question: 'What is 15 + 0?',
                options: ['0', '15', '1', '150'],
                correct: 1,
                explanation: 'Adding 0 to any number gives the same number (identity property).'
            },
            {
                type: 'fill-blank',
                question: 'The predecessor of 10 is ____.',
                answer: '9',
                explanation: 'The predecessor of 10 is 10 - 1 = 9.'
            }
        ]
    },
    'c6-ch3-quiz': {
        title: 'Playing With Numbers - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'Which of the following is a prime number?',
                options: ['4', '9', '11', '15'],
                correct: 2,
                explanation: '11 has only two factors: 1 and 11, so it is prime.'
            },
            {
                type: 'mcq',
                question: 'What is the HCF of 12 and 18?',
                options: ['2', '3', '6', '36'],
                correct: 2,
                explanation: 'The factors of 12 are 1, 2, 3, 4, 6, 12. The factors of 18 are 1, 2, 3, 6, 9, 18. The HCF is 6.'
            },
            {
                type: 'true-false',
                question: 'A prime number has exactly two factors.',
                correct: true,
                explanation: 'Yes, a prime number has exactly two factors: 1 and itself.'
            },
            {
                type: 'mcq',
                question: 'What is the LCM of 4 and 6?',
                options: ['2', '12', '24', '6'],
                correct: 1,
                explanation: 'The multiples of 4 are 4, 8, 12, 16... The multiples of 6 are 6, 12, 18... The LCM is 12.'
            },
            {
                type: 'fill-blank',
                question: 'The number 1 is ____ prime nor composite.',
                answer: 'neither',
                explanation: '1 has only one factor (itself), so it is neither prime nor composite.'
            }
        ]
    },
    'c6-ch4-quiz': {
        title: 'Basic Geometrical Ideas - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'A point has:',
                options: ['Length only', 'Width only', 'Both length and width', 'No size'],
                correct: 3,
                explanation: 'A point is a precise location with no size, length, or width.'
            },
            {
                type: 'mcq',
                question: 'How many endpoints does a line segment have?',
                options: ['0', '1', '2', 'Infinite'],
                correct: 2,
                explanation: 'A line segment has exactly two endpoints.'
            },
            {
                type: 'true-false',
                question: 'A line extends infinitely in both directions.',
                correct: true,
                explanation: 'Yes, a line has no endpoints and extends infinitely.'
            },
            {
                type: 'mcq',
                question: 'What is the measure of a right angle?',
                options: ['45°', '90°', '180°', '360°'],
                correct: 1,
                explanation: 'A right angle measures exactly 90°.'
            },
            {
                type: 'fill-blank',
                question: 'An angle less than 90° is called an ____ angle.',
                answer: 'acute',
                explanation: 'An angle measuring less than 90° is called an acute angle.'
            }
        ]
    },
    'c6-ch6-quiz': {
        title: 'Integers - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'Which of the following is the smallest?',
                options: ['-5', '0', '3', '-2'],
                correct: 0,
                explanation: '-5 is the smallest as it is the farthest to the left on the number line.'
            },
            {
                type: 'mcq',
                question: 'What is (-3) + 5?',
                options: ['2', '-2', '8', '-8'],
                correct: 0,
                explanation: '(-3) + 5 = 5 - 3 = 2'
            },
            {
                type: 'true-false',
                question: 'The absolute value of -7 is 7.',
                correct: true,
                explanation: 'Yes, the absolute value of any number is its distance from zero, which is always positive.'
            },
            {
                type: 'mcq',
                question: 'What is (-4) × (-3)?',
                options: ['-12', '12', '-7', '7'],
                correct: 1,
                explanation: 'Negative × Negative = Positive, so (-4) × (-3) = 12'
            },
            {
                type: 'fill-blank',
                question: 'The additive inverse of 5 is ____.',
                answer: '-5',
                explanation: 'The additive inverse of a number is the number that when added gives zero.'
            }
        ]
    },
    'c7-ch1-quiz': {
        title: 'Integers (Class 7) - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'What is (-15) ÷ (-3)?',
                options: ['5', '-5', '12', '-12'],
                correct: 0,
                explanation: 'Negative ÷ Negative = Positive, so (-15) ÷ (-3) = 5'
            },
            {
                type: 'mcq',
                question: 'What is the product of (-2) × (-3) × 4?',
                options: ['-24', '24', '-12', '12'],
                correct: 1,
                explanation: '(-2) × (-3) = 6, then 6 × 4 = 24'
            },
            {
                type: 'true-false',
                question: 'Division by zero is defined.',
                correct: false,
                explanation: 'Division by zero is not defined in mathematics.'
            },
            {
                type: 'mcq',
                question: 'What is (-10) - (-3)?',
                options: ['-13', '13', '-7', '7'],
                correct: 2,
                explanation: '(-10) - (-3) = (-10) + 3 = -7'
            },
            {
                type: 'fill-blank',
                question: 'The result of (-8) + 0 is ____.',
                answer: '-8',
                explanation: 'Adding zero to any number gives the same number.'
            }
        ]
    },
    'c7-ch6-quiz': {
        title: 'Triangle and Its Properties - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'How many medians does a triangle have?',
                options: ['1', '2', '3', '4'],
                correct: 2,
                explanation: 'A triangle has 3 medians, one from each vertex.'
            },
            {
                type: 'mcq',
                question: 'The point where medians of a triangle meet is called:',
                options: ['Circumcenter', 'Incenter', 'Centroid', 'Orthocenter'],
                correct: 2,
                explanation: 'The point where medians meet is called the centroid.'
            },
            {
                type: 'true-false',
                question: 'The sum of angles in any triangle is 180°.',
                correct: true,
                explanation: 'Yes, the sum of all three interior angles of a triangle is always 180°.'
            },
            {
                type: 'mcq',
                question: 'In a right triangle with sides 3 and 4, the hypotenuse is:',
                options: ['5', '6', '7', '8'],
                correct: 0,
                explanation: 'Using Pythagoras: c² = 3² + 4² = 9 + 16 = 25, so c = 5'
            },
            {
                type: 'fill-blank',
                question: 'A triangle with all sides equal is called an ____ triangle.',
                answer: 'equilateral',
                explanation: 'An equilateral triangle has all three sides equal.'
            }
        ]
    },
    'c7-ch9-quiz': {
        title: 'Rational Numbers - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'Which of the following is a rational number?',
                options: ['√2', 'π', '3/4', '√3'],
                correct: 2,
                explanation: '3/4 can be expressed as a ratio of two integers, so it is rational.'
            },
            {
                type: 'mcq',
                question: 'What is the additive inverse of -5/7?',
                options: ['5/7', '-5/7', '7/5', '-7/5'],
                correct: 0,
                explanation: 'The additive inverse of -5/7 is 5/7 because (-5/7) + (5/7) = 0.'
            },
            {
                type: 'true-false',
                question: 'Zero is a rational number.',
                correct: true,
                explanation: 'Yes, 0 can be written as 0/1, so it is a rational number.'
            },
            {
                type: 'mcq',
                question: 'What is the product of (2/3) × (-4/5)?',
                options: ['8/15', '-8/15', '6/5', '-6/5'],
                correct: 1,
                explanation: '(2/3) × (-4/5) = -8/15'
            },
            {
                type: 'fill-blank',
                question: 'A rational number is expressed as p/q where q is not equal to ____.',
                answer: '0',
                explanation: 'The denominator q cannot be zero in a rational number.'
            }
        ]
    },
    'c8-ch1-quiz': {
        title: 'Rational Numbers (Class 8) - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'Which property is NOT satisfied by division of rational numbers?',
                options: ['Closure', 'Commutative', 'Associative', 'None of these'],
                correct: 1,
                explanation: 'Division is not commutative: a ÷ b ≠ b ÷ a'
            },
            {
                type: 'mcq',
                question: 'What is the multiplicative identity of rational numbers?',
                options: ['0', '1', '-1', 'The number itself'],
                correct: 1,
                explanation: 'The multiplicative identity is 1 because a × 1 = a for any rational number a.'
            },
            {
                type: 'true-false',
                question: 'The product of two rational numbers is always a rational number.',
                correct: true,
                explanation: 'Yes, rational numbers are closed under multiplication.'
            },
            {
                type: 'mcq',
                question: 'What is the additive inverse of 7/(-3)?',
                options: ['7/3', '-7/3', '3/7', '-3/7'],
                correct: 0,
                explanation: '7/(-3) = -7/3, so its additive inverse is 7/3.'
            },
            {
                type: 'fill-blank',
                question: 'The distributive property states that a × (b + c) = ____.',
                answer: 'a × b + a × c',
                explanation: 'This is the distributive property of multiplication over addition.'
            }
        ]
    },
    'c8-ch2-quiz': {
        title: 'Linear Equations - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'What is the solution of 2x + 3 = 7?',
                options: ['2', '3', '4', '5'],
                correct: 0,
                explanation: '2x = 7 - 3 = 4, so x = 4/2 = 2'
            },
            {
                type: 'mcq',
                question: 'Which of the following is a linear equation?',
                options: ['x² + 2 = 0', '2x + 3 = 0', '√x + 1 = 0', '1/x = 2'],
                correct: 1,
                explanation: 'A linear equation has the variable to the power of 1 only.'
            },
            {
                type: 'true-false',
                question: 'A linear equation can have more than one solution.',
                correct: false,
                explanation: 'A linear equation in one variable has exactly one solution.'
            },
            {
                type: 'mcq',
                question: 'What is the solution of 3x - 5 = 10?',
                options: ['3', '4', '5', '6'],
                correct: 2,
                explanation: '3x = 10 + 5 = 15, so x = 15/3 = 5'
            },
            {
                type: 'fill-blank',
                question: 'The solution of x + 5 = 5 is ____.',
                answer: '0',
                explanation: 'x = 5 - 5 = 0'
            }
        ]
    },
    'c8-ch15-quiz': {
        title: 'Introduction to Graphs - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'A bar graph is used to:',
                options: ['Show continuous data', 'Compare categories', 'Show trends over time', 'Show percentages'],
                correct: 1,
                explanation: 'Bar graphs are primarily used to compare different categories of data.'
            },
            {
                type: 'mcq',
                question: 'The horizontal axis in a graph is called the:',
                options: ['Y-axis', 'X-axis', 'Z-axis', 'Origin'],
                correct: 1,
                explanation: 'The horizontal axis is called the X-axis.'
            },
            {
                type: 'true-false',
                question: 'A pie chart shows data as slices of a circle.',
                correct: true,
                explanation: 'Yes, a pie chart represents data as proportional slices of a circle.'
            },
            {
                type: 'mcq',
                question: 'Which graph is best for showing change over time?',
                options: ['Bar graph', 'Pie chart', 'Line graph', 'Histogram'],
                correct: 2,
                explanation: 'Line graphs are best for showing changes over time.'
            },
            {
                type: 'fill-blank',
                question: 'The point where X-axis and Y-axis intersect is called the ____.',
                answer: 'origin',
                explanation: 'The intersection point (0,0) is called the origin.'
            }
        ]
    },
    'c9-ch1-quiz': {
        title: 'Number Systems - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'Which of the following is an irrational number?',
                options: ['2/3', '√4', '√2', '0.25'],
                correct: 2,
                explanation: '√2 cannot be expressed as a fraction and has non-terminating, non-repeating decimal.'
            },
            {
                type: 'mcq',
                question: 'What is the decimal expansion of √2?',
                options: ['1.414', '1.41421356...', '1.41', '1.4'],
                correct: 1,
                explanation: '√2 = 1.41421356... (non-terminating, non-repeating)'
            },
            {
                type: 'true-false',
                question: 'The sum of a rational and irrational number is always irrational.',
                correct: true,
                explanation: 'Yes, this is a property of irrational numbers.'
            },
            {
                type: 'mcq',
                question: 'Which of the following is rational?',
                options: ['π', 'e', '√9', '√5'],
                correct: 2,
                explanation: '√9 = 3, which is rational.'
            },
            {
                type: 'fill-blank',
                question: 'An irrational number has a ____ decimal expansion.',
                answer: 'non-terminating non-repeating',
                explanation: 'Irrational numbers have non-terminating, non-repeating decimal expansions.'
            }
        ]
    },
    'c9-ch2-quiz': {
        title: 'Polynomials - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'What is the degree of the polynomial x³ + 2x² - 5x + 1?',
                options: ['1', '2', '3', '4'],
                correct: 2,
                explanation: 'The degree is the highest power of the variable, which is 3.'
            },
            {
                type: 'mcq',
                question: 'What is the remainder when x² + 3x - 4 is divided by (x - 2)?',
                options: ['2', '4', '6', '8'],
                correct: 2,
                explanation: 'Using Remainder Theorem: p(2) = 4 + 6 - 4 = 6'
            },
            {
                type: 'true-false',
                question: 'A polynomial of degree 2 is called a quadratic polynomial.',
                correct: true,
                explanation: 'Yes, a polynomial with degree 2 is called quadratic.'
            },
            {
                type: 'mcq',
                question: 'What is the value of the polynomial p(x) = 2x - 3 at x = 2?',
                options: ['1', '2', '3', '4'],
                correct: 0,
                explanation: 'p(2) = 2(2) - 3 = 4 - 3 = 1'
            },
            {
                type: 'fill-blank',
                question: 'A polynomial with one term is called a ____.',
                answer: 'monomial',
                explanation: 'A monomial has only one term.'
            }
        ]
    },
    'c9-ch3-quiz': {
        title: 'Coordinate Geometry - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'The coordinates of the origin are:',
                options: ['(1,1)', '(0,0)', '(1,0)', '(0,1)'],
                correct: 1,
                explanation: 'The origin is where both axes intersect, at (0,0).'
            },
            {
                type: 'mcq',
                question: 'In which quadrant is the point (-3, 4) located?',
                options: ['First', 'Second', 'Third', 'Fourth'],
                correct: 1,
                explanation: '(-3, 4) has negative x and positive y, so it is in the second quadrant.'
            },
            {
                type: 'true-false',
                question: 'The x-coordinate is always written first in an ordered pair.',
                correct: true,
                explanation: 'Yes, coordinates are written as (x, y) with x first.'
            },
            {
                type: 'mcq',
                question: 'What is the y-coordinate of the point (5, -2)?',
                options: ['5', '-2', '2', '-5'],
                correct: 1,
                explanation: 'In (x, y) format, the second number is the y-coordinate, so y = -2.'
            },
            {
                type: 'fill-blank',
                question: 'The horizontal axis is called the ____-axis.',
                answer: 'x',
                explanation: 'The horizontal axis is the X-axis.'
            }
        ]
    },
    'c10-ch1-quiz': {
        title: 'Real Numbers - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'According to the Fundamental Theorem of Arithmetic, every composite number can be expressed as:',
                options: ['Sum of primes', 'Product of primes', 'Difference of primes', 'Quotient of primes'],
                correct: 1,
                explanation: 'Every composite number can be expressed as a product of primes.'
            },
            {
                type: 'mcq',
                question: 'What is the prime factorisation of 60?',
                options: ['2 × 3 × 5', '2² × 3 × 5', '2 × 3² × 5', '2³ × 3 × 5'],
                correct: 1,
                explanation: '60 = 2 × 30 = 2 × 2 × 15 = 2² × 3 × 5'
            },
            {
                type: 'true-false',
                question: 'The prime factorisation of a number is unique.',
                correct: true,
                explanation: 'Yes, the Fundamental Theorem of Arithmetic states this.'
            },
            {
                type: 'mcq',
                question: 'What is the LCM of 12 and 18 using prime factorisation?',
                options: ['36', '6', '72', '216'],
                correct: 0,
                explanation: '12 = 2² × 3, 18 = 2 × 3². LCM = 2² × 3² = 36'
            },
            {
                type: 'fill-blank',
                question: 'If a number is not divisible by any prime less than its square root, it is ____.',
                answer: 'prime',
                explanation: 'This is a test for primality.'
            }
        ]
    },
    'c10-ch4-quiz': {
        title: 'Quadratic Equations - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'What is the discriminant of the equation x² - 5x + 6 = 0?',
                options: ['1', '25', '-1', '49'],
                correct: 0,
                explanation: 'D = b² - 4ac = (-5)² - 4(1)(6) = 25 - 24 = 1'
            },
            {
                type: 'mcq',
                question: 'If the discriminant is positive, the equation has:',
                options: ['No real roots', 'One real root', 'Two distinct real roots', 'Infinite roots'],
                correct: 2,
                explanation: 'A positive discriminant means two distinct real roots.'
            },
            {
                type: 'true-false',
                question: 'A quadratic equation always has two solutions.',
                correct: true,
                explanation: 'Yes, but they may be real or complex, and may be equal.'
            },
            {
                type: 'mcq',
                question: 'What is the sum of roots of x² - 5x + 6 = 0?',
                options: ['5', '-5', '6', '-6'],
                correct: 0,
                explanation: 'Sum of roots = -b/a = -(-5)/1 = 5'
            },
            {
                type: 'fill-blank',
                question: 'The quadratic formula is x = (-b ± ____) / 2a',
                answer: '√(b²-4ac)',
                explanation: 'This is the quadratic formula for solving ax² + bx + c = 0.'
            }
        ]
    },
    'c10-ch8-quiz': {
        title: 'Introduction to Trigonometry - Quiz',
        questions: [
            {
                type: 'mcq',
                question: 'sin θ is equal to:',
                options: ['Base/Hypotenuse', 'Perpendicular/Base', 'Perpendicular/Hypotenuse', 'Hypotenuse/Base'],
                correct: 2,
                explanation: 'sin θ = Perpendicular/Hypotenuse'
            },
            {
                type: 'mcq',
                question: 'What is the value of tan 45°?',
                options: ['0', '1', '√3', 'Not defined'],
                correct: 1,
                explanation: 'tan 45° = 1'
            },
            {
                type: 'true-false',
                question: 'sin²θ + cos²θ = 1 for any angle θ.',
                correct: true,
                explanation: 'This is a fundamental trigonometric identity.'
            },
            {
                type: 'mcq',
                question: 'cosec θ is the reciprocal of:',
                options: ['sin θ', 'cos θ', 'tan θ', 'cot θ'],
                correct: 0,
                explanation: 'cosec θ = 1/sin θ'
            },
            {
                type: 'fill-blank',
                question: 'tan θ = ____ / cos θ',
                answer: 'sin',
                explanation: 'tan θ = sin θ / cos θ'
            }
        ]
    }
};

export function renderQuiz(quizId) {
    const quiz = QUIZ_DATA[quizId];
    if (!quiz) {
        renderContent('<div class="error">Quiz not found</div>');
        return;
    }

    const html = `
        <div class="quiz-page animate-fadeIn">
            <div class="quiz-header card mb-6">
                <h1 class="mb-2">${quiz.title}</h1>
                <p class="text-secondary">${quiz.questions.length} Questions</p>
            </div>

            <div class="quiz-container" id="quiz-container">
                ${quiz.questions.map((q, index) => renderQuestion(q, index)).join('')}
            </div>

            <div class="quiz-actions mt-6">
                <button class="btn btn-primary w-100" onclick="submitQuiz('${quizId}')">
                    Submit Quiz
                </button>
            </div>
        </div>
    `;

    renderContent(html);
}

function renderQuestion(question, index) {
    let questionHtml = `
        <div class="card question-card mb-4" data-index="${index}" data-type="${question.type}">
            <div class="question-header mb-4">
                <span class="badge badge-primary">Question ${index + 1}</span>
                <span class="badge badge-secondary">${getQuestionTypeLabel(question.type)}</span>
            </div>
            <h3 class="question-text mb-4">${question.question}</h3>
    `;

    switch (question.type) {
        case 'mcq':
            questionHtml += `
                <div class="options-list">
                    ${question.options.map((opt, i) => `
                        <label class="option-label">
                            <input type="radio" name="q${index}" value="${i}">
                            <span>${opt}</span>
                        </label>
                    `).join('')}
                </div>
            `;
            break;
        case 'true-false':
            questionHtml += `
                <div class="options-list">
                    <label class="option-label">
                        <input type="radio" name="q${index}" value="true">
                        <span>True</span>
                    </label>
                    <label class="option-label">
                        <input type="radio" name="q${index}" value="false">
                        <span>False</span>
                    </label>
                </div>
            `;
            break;
        case 'fill-blank':
            questionHtml += `
                <input type="text" class="fill-blank-input" name="q${index}" placeholder="Type your answer">
            `;
            break;
    }

    questionHtml += `
            <div class="question-feedback hidden" id="feedback-${index}"></div>
        </div>
    `;

    return questionHtml;
}

function getQuestionTypeLabel(type) {
    const labels = {
        'mcq': 'Multiple Choice',
        'true-false': 'True/False',
        'fill-blank': 'Fill in the Blank'
    };
    return labels[type] || type;
}

function submitQuiz(quizId) {
    const quiz = QUIZ_DATA[quizId];
    if (!quiz) return;

    let correct = 0;
    let total = quiz.questions.length;

    quiz.questions.forEach((q, index) => {
        const card = document.querySelector(`[data-index="${index}"]`);
        const feedback = document.getElementById(`feedback-${index}`);
        let userAnswer = null;

        switch (q.type) {
            case 'mcq':
                const selected = card.querySelector(`input[name="q${index}"]:checked`);
                if (selected) userAnswer = parseInt(selected.value);
                break;
            case 'true-false':
                const selectedTF = card.querySelector(`input[name="q${index}"]:checked`);
                if (selectedTF) userAnswer = selectedTF.value === 'true';
                break;
            case 'fill-blank':
                const input = card.querySelector(`input[name="q${index}"]`);
                if (input) userAnswer = input.value.trim().toLowerCase();
                break;
        }

        const isCorrect = checkAnswer(q, userAnswer);
        if (isCorrect) correct++;

        feedback.classList.remove('hidden');
        feedback.innerHTML = `
            <div class="feedback-box ${isCorrect ? 'correct' : 'incorrect'}">
                <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong>
                <p>${q.explanation}</p>
            </div>
        `;
    });

    const score = Math.round((correct / total) * 100);

    // Save quiz result
    Storage.addQuizResult({
        quizId: quizId,
        title: quiz.title,
        score: score,
        correct: correct,
        total: total
    });

    // Update achievements
    const achievements = Storage.getAchievements();
    achievements.totalQuizzes++;
    if (score === 100) {
        achievements.unlocked.push('perfect_quiz');
    }
    Storage.setAchievements(achievements);

    // Show results
    showToast(`Quiz completed! Score: ${score}%`, score >= 80 ? 'success' : 'info');

    // Scroll to top
    window.scrollTo(0, 0);
}

function checkAnswer(question, userAnswer) {
    switch (question.type) {
        case 'mcq':
            return userAnswer === question.correct;
        case 'true-false':
            return userAnswer === question.correct;
        case 'fill-blank':
            return userAnswer === question.answer.toLowerCase();
        default:
            return false;
    }
}

window.submitQuiz = submitQuiz;
