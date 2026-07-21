// GeoLab Formulas Data
// Mathematical formulas organized by category

export const FORMULAS = [
    // Number System
    {
        id: 'f-1',
        name: 'Place Value',
        category: 'Number System',
        formula: 'Value = Digit × Place Value',
        description: 'The value of a digit depends on its position in the number',
        example: 'In 3456, 5 has value 5 × 100 = 500',
        class: [6]
    },
    {
        id: 'f-2',
        name: 'HCF by Division Method',
        category: 'Number System',
        formula: 'HCF(a,b) = HCF(b, a mod b)',
        description: 'Euclidean algorithm for finding Highest Common Factor',
        example: 'HCF(48, 18) = HCF(18, 12) = HCF(12, 6) = 6',
        class: [6, 7, 8]
    },
    {
        id: 'f-3',
        name: 'LCM',
        category: 'Number System',
        formula: 'LCM × HCF = Product of Numbers',
        description: 'Relationship between LCM and HCF of two numbers',
        example: 'LCM(12, 18) × HCF(12, 18) = 12 × 18',
        class: [6, 7]
    },
    // Algebra
    {
        id: 'f-4',
        name: 'Distributive Property',
        category: 'Algebra',
        formula: 'a(b + c) = ab + ac',
        description: 'Multiplication distributes over addition',
        example: '2(x + 3) = 2x + 6',
        class: [6, 7, 8]
    },
    {
        id: 'f-5',
        name: 'Linear Equation',
        category: 'Algebra',
        formula: 'ax + b = 0, x = -b/a',
        description: 'Solution of linear equation in one variable',
        example: '2x + 6 = 0, x = -6/2 = -3',
        class: [7, 8]
    },
    {
        id: 'f-6',
        name: 'Quadratic Formula',
        category: 'Algebra',
        formula: 'x = (-b ± √(b²-4ac)) / 2a',
        description: 'Solution of quadratic equation ax² + bx + c = 0',
        example: 'For x² - 5x + 6 = 0, x = (5 ± √(25-24)) / 2',
        class: [10]
    },
    {
        id: 'f-7',
        name: '(a + b)²',
        category: 'Algebra',
        formula: '(a + b)² = a² + 2ab + b²',
        description: 'Square of sum',
        example: '(x + 3)² = x² + 6x + 9',
        class: [8, 9]
    },
    {
        id: 'f-8',
        name: '(a - b)²',
        category: 'Algebra',
        formula: '(a - b)² = a² - 2ab + b²',
        description: 'Square of difference',
        example: '(x - 3)² = x² - 6x + 9',
        class: [8, 9]
    },
    {
        id: 'f-9',
        name: 'a² - b²',
        category: 'Algebra',
        formula: 'a² - b² = (a + b)(a - b)',
        description: 'Difference of squares',
        example: 'x² - 9 = (x + 3)(x - 3)',
        class: [8, 9]
    },
    {
        id: 'f-10',
        name: '(a + b)³',
        category: 'Algebra',
        formula: '(a + b)³ = a³ + 3a²b + 3ab² + b³',
        description: 'Cube of sum',
        example: '(x + 2)³ = x³ + 6x² + 12x + 8',
        class: [9]
    },
    {
        id: 'f-11',
        name: '(a - b)³',
        category: 'Algebra',
        formula: '(a - b)³ = a³ - 3a²b + 3ab² - b³',
        description: 'Cube of difference',
        example: '(x - 2)³ = x³ - 6x² + 12x - 8',
        class: [9]
    },
    // Geometry
    {
        id: 'f-12',
        name: 'Perimeter of Rectangle',
        category: 'Geometry',
        formula: 'P = 2(l + b)',
        description: 'Perimeter of rectangle with length l and breadth b',
        example: 'For l = 5, b = 3, P = 2(5 + 3) = 16',
        class: [6, 7]
    },
    {
        id: 'f-13',
        name: 'Area of Rectangle',
        category: 'Geometry',
        formula: 'A = l × b',
        description: 'Area of rectangle with length l and breadth b',
        example: 'For l = 5, b = 3, A = 5 × 3 = 15',
        class: [6, 7]
    },
    {
        id: 'f-14',
        name: 'Perimeter of Square',
        category: 'Geometry',
        formula: 'P = 4a',
        description: 'Perimeter of square with side a',
        example: 'For a = 4, P = 4 × 4 = 16',
        class: [6, 7]
    },
    {
        id: 'f-15',
        name: 'Area of Square',
        category: 'Geometry',
        formula: 'A = a²',
        description: 'Area of square with side a',
        example: 'For a = 4, A = 4² = 16',
        class: [6, 7]
    },
    {
        id: 'f-16',
        name: 'Perimeter of Triangle',
        category: 'Geometry',
        formula: 'P = a + b + c',
        description: 'Perimeter of triangle with sides a, b, c',
        example: 'For a = 3, b = 4, c = 5, P = 3 + 4 + 5 = 12',
        class: [6, 7]
    },
    {
        id: 'f-17',
        name: 'Area of Triangle',
        category: 'Geometry',
        formula: 'A = (1/2) × b × h',
        description: 'Area of triangle with base b and height h',
        example: 'For b = 6, h = 4, A = (1/2) × 6 × 4 = 12',
        class: [6, 7, 9]
    },
    {
        id: 'f-18',
        name: 'Heron Formula',
        category: 'Geometry',
        formula: 'A = √(s(s-a)(s-b)(s-c))',
        description: 'Area of triangle with sides a, b, c and s = (a+b+c)/2',
        example: 'For a = 3, b = 4, c = 5, s = 6, A = √(6×3×2×1) = 6',
        class: [9]
    },
    {
        id: 'f-19',
        name: 'Circumference of Circle',
        category: 'Geometry',
        formula: 'C = 2πr',
        description: 'Circumference of circle with radius r',
        example: 'For r = 7, C = 2 × (22/7) × 7 = 44',
        class: [7, 10]
    },
    {
        id: 'f-20',
        name: 'Area of Circle',
        category: 'Geometry',
        formula: 'A = πr²',
        description: 'Area of circle with radius r',
        example: 'For r = 7, A = (22/7) × 7² = 154',
        class: [7, 10]
    },
    {
        id: 'f-21',
        name: 'Pythagoras Theorem',
        category: 'Geometry',
        formula: 'a² + b² = c²',
        description: 'In right triangle, hypotenuse² = sum of squares of other sides',
        example: 'For a = 3, b = 4, c = √(9 + 16) = 5',
        class: [7, 8, 10]
    },
    {
        id: 'f-22',
        name: 'Sum of Angles in Triangle',
        category: 'Geometry',
        formula: '∠A + ∠B + ∠C = 180°',
        description: 'Sum of interior angles of any triangle is 180°',
        example: 'If ∠A = 60°, ∠B = 70°, then ∠C = 50°',
        class: [6, 7, 8]
    },
    {
        id: 'f-23',
        name: 'Sum of Angles in Quadrilateral',
        category: 'Geometry',
        formula: 'Sum = 360°',
        description: 'Sum of interior angles of any quadrilateral is 360°',
        example: 'For a quadrilateral, all angles add to 360°',
        class: [8, 9]
    },
    {
        id: 'f-24',
        name: 'Sum of Angles in Polygon',
        category: 'Geometry',
        formula: 'Sum = (n-2) × 180°',
        description: 'Sum of interior angles of n-sided polygon',
        example: 'For pentagon (n=5), Sum = 3 × 180° = 540°',
        class: [8]
    },
    // Mensuration (3D)
    {
        id: 'f-25',
        name: 'Surface Area of Cuboid',
        category: 'Mensuration',
        formula: 'SA = 2(lb + bh + hl)',
        description: 'Total surface area of cuboid',
        example: 'For l=5, b=3, h=2, SA = 2(15+6+10) = 62',
        class: [8, 9]
    },
    {
        id: 'f-26',
        name: 'Volume of Cuboid',
        category: 'Mensuration',
        formula: 'V = l × b × h',
        description: 'Volume of cuboid',
        example: 'For l=5, b=3, h=2, V = 5 × 3 × 2 = 30',
        class: [8, 9]
    },
    {
        id: 'f-27',
        name: 'Surface Area of Cube',
        category: 'Mensuration',
        formula: 'SA = 6a²',
        description: 'Total surface area of cube with side a',
        example: 'For a = 3, SA = 6 × 9 = 54',
        class: [8, 9]
    },
    {
        id: 'f-28',
        name: 'Volume of Cube',
        category: 'Mensuration',
        formula: 'V = a³',
        description: 'Volume of cube with side a',
        example: 'For a = 3, V = 27',
        class: [8, 9]
    },
    {
        id: 'f-29',
        name: 'Surface Area of Cylinder',
        category: 'Mensuration',
        formula: 'SA = 2πr(r + h)',
        description: 'Total surface area of cylinder',
        example: 'For r=7, h=10, SA = 2π×7×17 = 748',
        class: [8, 9, 10]
    },
    {
        id: 'f-30',
        name: 'Volume of Cylinder',
        category: 'Mensuration',
        formula: 'V = πr²h',
        description: 'Volume of cylinder',
        example: 'For r=7, h=10, V = π×49×10 = 1540',
        class: [8, 9, 10]
    },
    {
        id: 'f-31',
        name: 'Surface Area of Cone',
        category: 'Mensuration',
        formula: 'SA = πr(l + r)',
        description: 'Total surface area of cone, l = slant height',
        example: 'For r=7, l=25, SA = π×7×32 = 704',
        class: [9, 10]
    },
    {
        id: 'f-32',
        name: 'Volume of Cone',
        category: 'Mensuration',
        formula: 'V = (1/3)πr²h',
        description: 'Volume of cone',
        example: 'For r=7, h=24, V = (1/3)π×49×24 = 1232',
        class: [9, 10]
    },
    {
        id: 'f-33',
        name: 'Surface Area of Sphere',
        category: 'Mensuration',
        formula: 'SA = 4πr²',
        description: 'Surface area of sphere',
        example: 'For r = 7, SA = 4π×49 = 616',
        class: [9, 10]
    },
    {
        id: 'f-34',
        name: 'Volume of Sphere',
        category: 'Mensuration',
        formula: 'V = (4/3)πr³',
        description: 'Volume of sphere',
        example: 'For r = 7, V = (4/3)π×343 = 1437',
        class: [9, 10]
    },
    // Trigonometry
    {
        id: 'f-35',
        name: 'sin θ',
        category: 'Trigonometry',
        formula: 'sin θ = Perpendicular / Hypotenuse',
        description: 'Sine of angle in right triangle',
        example: 'For P=3, H=5, sin θ = 3/5',
        class: [10]
    },
    {
        id: 'f-36',
        name: 'cos θ',
        category: 'Trigonometry',
        formula: 'cos θ = Base / Hypotenuse',
        description: 'Cosine of angle in right triangle',
        example: 'For B=4, H=5, cos θ = 4/5',
        class: [10]
    },
    {
        id: 'f-37',
        name: 'tan θ',
        category: 'Trigonometry',
        formula: 'tan θ = Perpendicular / Base',
        description: 'Tangent of angle in right triangle',
        example: 'For P=3, B=4, tan θ = 3/4',
        class: [10]
    },
    {
        id: 'f-38',
        name: 'sin²θ + cos²θ',
        category: 'Trigonometry',
        formula: 'sin²θ + cos²θ = 1',
        description: 'Fundamental trigonometric identity',
        example: 'For any angle θ, this identity holds',
        class: [10]
    },
    {
        id: 'f-39',
        name: 'sec θ',
        category: 'Trigonometry',
        formula: 'sec θ = 1/cos θ = Hypotenuse / Base',
        description: 'Secant of angle',
        example: 'For cos θ = 4/5, sec θ = 5/4',
        class: [10]
    },
    {
        id: 'f-40',
        name: 'cosec θ',
        category: 'Trigonometry',
        formula: 'cosec θ = 1/sin θ = Hypotenuse / Perpendicular',
        description: 'Cosecant of angle',
        example: 'For sin θ = 3/5, cosec θ = 5/3',
        class: [10]
    },
    {
        id: 'f-41',
        name: 'cot θ',
        category: 'Trigonometry',
        formula: 'cot θ = 1/tan θ = Base / Perpendicular',
        description: 'Cotangent of angle',
        example: 'For tan θ = 3/4, cot θ = 4/3',
        class: [10]
    },
    // Statistics
    {
        id: 'f-42',
        name: 'Mean (Average)',
        formula: 'Mean = Sum of values / Number of values',
        category: 'Statistics',
        description: 'Arithmetic mean of data set',
        example: 'Mean of 2, 4, 6 = (2+4+6)/3 = 4',
        class: [7, 8, 9, 10]
    },
    {
        id: 'f-43',
        name: 'Median',
        category: 'Statistics',
        formula: 'Middle value when arranged in order',
        description: 'Median is the middle value of ordered data',
        example: 'Median of 2, 4, 6 is 4',
        class: [7, 8, 9, 10]
    },
    {
        id: 'f-44',
        name: 'Mode',
        category: 'Statistics',
        formula: 'Most frequently occurring value',
        description: 'Mode is the value that appears most often',
        example: 'Mode of 2, 2, 4, 6 is 2',
        class: [7, 8, 9, 10]
    },
    {
        id: 'f-45',
        name: 'Range',
        category: 'Statistics',
        formula: 'Range = Maximum - Minimum',
        description: 'Difference between highest and lowest values',
        example: 'Range of 2, 4, 6 = 6 - 2 = 4',
        class: [8, 9]
    },
    // Coordinate Geometry
    {
        id: 'f-46',
        name: 'Distance Formula',
        category: 'Coordinate Geometry',
        formula: 'd = √((x₂-x₁)² + (y₂-y₁)²)',
        description: 'Distance between two points (x₁,y₁) and (x₂,y₂)',
        example: 'Distance between (1,2) and (4,6) = √(9+16) = 5',
        class: [10]
    },
    {
        id: 'f-47',
        name: 'Section Formula',
        category: 'Coordinate Geometry',
        formula: 'x = (mx₂ + nx₁)/(m+n), y = (my₂ + ny₁)/(m+n)',
        description: 'Point dividing line in ratio m:n',
        example: 'Midpoint (m=n=1): x = (x₁+x₂)/2, y = (y₁+y₂)/2',
        class: [10]
    },
    {
        id: 'f-48',
        name: 'Area of Triangle (Coordinates)',
        category: 'Coordinate Geometry',
        formula: 'A = (1/2)|x₁(y₂-y₃) + x₂(y₃-y₁) + x₃(y₁-y₂)|',
        description: 'Area of triangle with vertices (x₁,y₁), (x₂,y₂), (x₃,y₃)',
        example: 'Area of triangle with (0,0), (4,0), (0,3) = 6',
        class: [10]
    },
    // Arithmetic Progression
    {
        id: 'f-49',
        name: 'nth Term of AP',
        category: 'Arithmetic Progression',
        formula: 'aₙ = a + (n-1)d',
        description: 'nth term of AP with first term a and common difference d',
        example: 'For AP 2, 5, 8..., a₅ = 2 + 4×3 = 14',
        class: [10]
    },
    {
        id: 'f-50',
        name: 'Sum of n Terms of AP',
        category: 'Arithmetic Progression',
        formula: 'Sₙ = (n/2)[2a + (n-1)d]',
        description: 'Sum of first n terms of AP',
        example: 'Sum of first 5 terms of 2, 5, 8... = (5/2)[4+12] = 40',
        class: [10]
    },
    // Exponents
    {
        id: 'f-51',
        name: 'Product Rule',
        category: 'Exponents',
        formula: 'aᵐ × aⁿ = aᵐ⁺ⁿ',
        description: 'When multiplying same bases, add exponents',
        example: '2³ × 2⁴ = 2⁷ = 128',
        class: [7, 8]
    },
    {
        id: 'f-52',
        name: 'Quotient Rule',
        category: 'Exponents',
        formula: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ',
        description: 'When dividing same bases, subtract exponents',
        example: '2⁵ ÷ 2³ = 2² = 4',
        class: [7, 8]
    },
    {
        id: 'f-53',
        name: 'Power Rule',
        category: 'Exponents',
        formula: '(aᵐ)ⁿ = aᵐⁿ',
        description: 'Power of a power, multiply exponents',
        example: '(2³)² = 2⁶ = 64',
        class: [7, 8]
    },
    {
        id: 'f-54',
        name: 'Zero Exponent',
        category: 'Exponents',
        formula: 'a⁰ = 1',
        description: 'Any non-zero number to power 0 equals 1',
        example: '5⁰ = 1',
        class: [8]
    },
    {
        id: 'f-55',
        name: 'Negative Exponent',
        category: 'Exponents',
        formula: 'a⁻ⁿ = 1/aⁿ',
        description: 'Negative exponent means reciprocal',
        example: '2⁻³ = 1/2³ = 1/8',
        class: [8]
    },
    // Percentage and Interest
    {
        id: 'f-56',
        name: 'Percentage',
        category: 'Percentage',
        formula: 'Percentage = (Part/Whole) × 100',
        description: 'Calculate percentage of a quantity',
        example: '50 is what % of 200? (50/200)×100 = 25%',
        class: [7, 8]
    },
    {
        id: 'f-57',
        name: 'Simple Interest',
        category: 'Percentage',
        formula: 'SI = (P × R × T) / 100',
        description: 'Simple Interest on Principal P at Rate R for Time T',
        example: 'SI on ₹1000 at 5% for 2 years = ₹100',
        class: [7, 8]
    },
    {
        id: 'f-58',
        name: 'Compound Interest',
        category: 'Percentage',
        formula: 'A = P(1 + R/100)ᵀ',
        description: 'Amount with compound interest',
        class: [8]
    },
    {
        id: 'f-59',
        name: 'Profit',
        category: 'Percentage',
        formula: 'Profit = SP - CP',
        description: 'Profit is Selling Price minus Cost Price',
        example: 'CP = 100, SP = 120, Profit = 20',
        class: [7, 8]
    },
    {
        id: 'f-60',
        name: 'Loss',
        category: 'Percentage',
        formula: 'Loss = CP - SP',
        description: 'Loss is Cost Price minus Selling Price',
        example: 'CP = 100, SP = 80, Loss = 20',
        class: [7, 8]
    },
    // Ratio and Proportion
    {
        id: 'f-61',
        name: 'Ratio',
        category: 'Ratio and Proportion',
        formula: 'a:b = a/b',
        description: 'Ratio compares two quantities',
        example: 'Ratio of 3 to 6 is 3:6 = 1:2',
        class: [6, 7]
    },
    {
        id: 'f-62',
        name: 'Proportion',
        category: 'Ratio and Proportion',
        formula: 'a:b = c:d',
        a × d = b × c',
        description: 'Four quantities are in proportion',
        example: '2:3 = 4:6, 2×6 = 3×4',
        class: [6, 7]
    },
    // Probability
    {
        id: 'f-63',
        name: 'Probability',
        category: 'Probability',
        formula: 'P(E) = Number of favorable outcomes / Total outcomes',
        description: 'Probability of an event',
        example: 'P(heads) = 1/2 for a fair coin',
        class: [9, 10]
    }
];

export const FORMULA_CATEGORIES = [
    'Number System',
    'Algebra',
    'Geometry',
    'Mensuration',
    'Trigonometry',
    'Statistics',
    'Coordinate Geometry',
    'Arithmetic Progression',
    'Exponents',
    'Percentage',
    'Ratio and Proportion',
    'Probability'
];
