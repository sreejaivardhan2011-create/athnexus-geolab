// GeoLab Lesson Content Data
// Educational content for lessons

export const LESSON_CONTENT = {
    // Class 6 - Chapter 1
    'c6-ch1-l1': `
        <div class="lesson-content">
            <h2>Introduction to Numbers</h2>
            <p class="mb-4">Numbers are everywhere around us. We use numbers to count, measure, label, and more.</p>
            
            <h3>What are Numbers?</h3>
            <p class="mb-4">A number is a mathematical object used to count, measure, and label. The most basic numbers are the counting numbers: 1, 2, 3, 4, 5, ...</p>
            
            <h3>Uses of Numbers in Daily Life</h3>
            <ul class="mb-4">
                <li>Counting objects (books, pencils, etc.)</li>
                <li>Telling time</li>
                <li>Measuring length, weight, etc.</li>
                <li>Representing dates and years</li>
                <li>Phone numbers and addresses</li>
            </ul>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example</h4>
                <p>If you have 5 apples and your friend gives you 3 more, you now have 8 apples total.</p>
            </div>
            
            <h3>Key Points</h3>
            <ul>
                <li>Numbers help us count and measure things</li>
                <li>We use numbers in our everyday life</li>
                <li>Numbers can be very large or very small</li>
            </ul>
        </div>
    `,
    'c6-ch1-l2': `
        <div class="lesson-content">
            <h2>Place Value System</h2>
            <p class="mb-4">The place value system helps us understand the value of each digit in a number based on its position.</p>
            
            <h3>Understanding Place Value</h3>
            <p class="mb-4">In our number system, the value of a digit depends on its place or position in the number.</p>
            
            <div class="place-value-table card p-4 mb-4">
                <table>
                    <tr>
                        <th>Thousands</th>
                        <th>Hundreds</th>
                        <th>Tens</th>
                        <th>Ones</th>
                    </tr>
                    <tr>
                        <td>1000</td>
                        <td>100</td>
                        <td>10</td>
                        <td>1</td>
                    </tr>
                </table>
            </div>
            
            <h3>Example: 3456</h3>
            <ul class="mb-4">
                <li>6 is in the ones place: 6 × 1 = 6</li>
                <li>5 is in the tens place: 5 × 10 = 50</li>
                <li>4 is in the hundreds place: 4 × 100 = 400</li>
                <li>3 is in the thousands place: 3 × 1000 = 3000</li>
            </ul>
            
            <div class="note-box p-4 mb-4" style="background: var(--bg-secondary); border-left: 4px solid var(--primary);">
                <strong>Note:</strong> The place value of a digit increases by 10 times as we move from right to left.
            </div>
        </div>
    `,
    // Class 6 - Chapter 4 (Geometry)
    'c6-ch4-l1': `
        <div class="lesson-content">
            <h2>Points, Lines and Curves</h2>
            <p class="mb-4">Geometry is the study of shapes, sizes, and positions of things. Let's start with the basic concepts.</p>
            
            <h3>Point</h3>
            <p class="mb-4">A point is a precise location in space. It has no size, no length, no width, and no height. We represent a point with a tiny dot and name it with a capital letter.</p>
            
            <h3>Line</h3>
            <p class="mb-4">A line is a straight path that extends infinitely in both directions. It has no endpoints. A line is named by any two points on it.</p>
            
            <h3>Line Segment</h3>
            <p class="mb-4">A line segment is a part of a line that has two endpoints. It has a definite length.</p>
            
            <h3>Ray</h3>
            <p class="mb-4">A ray is a part of a line that has one endpoint and extends infinitely in one direction.</p>
            
            <h3>Curve</h3>
            <p class="mb-4">A curve is a smooth, continuous line that is not straight. It can be open or closed.</p>
            
            <div class="visual-box card p-4 mb-4">
                <h4>Visual Representation</h4>
                <p>Imagine drawing these on paper:</p>
                <ul>
                    <li>Point: • (a single dot)</li>
                    <li>Line: ←→ (extends both ways)</li>
                    <li>Line Segment: — (has two ends)</li>
                    <li>Ray: → (has one end, goes one way)</li>
                </ul>
            </div>
        </div>
    `,
    'c6-ch4-l3': `
        <div class="lesson-content">
            <h2>Angles</h2>
            <p class="mb-4">An angle is formed when two rays meet at a common point called the vertex.</p>
            
            <h3>Parts of an Angle</h3>
            <ul class="mb-4">
                <li><strong>Arms:</strong> The two rays that form the angle</li>
                <li><strong>Vertex:</strong> The common point where the arms meet</li>
            </ul>
            
            <h3>Types of Angles</h3>
            
            <div class="angle-types card p-4 mb-4">
                <h4>Right Angle</h4>
                <p>An angle that measures exactly 90°. It looks like the corner of a square.</p>
            </div>
            
            <div class="angle-types card p-4 mb-4">
                <h4>Acute Angle</h4>
                <p>An angle that measures less than 90°. It is smaller than a right angle.</p>
            </div>
            
            <div class="angle-types card p-4 mb-4">
                <h4>Obtuse Angle</h4>
                <p>An angle that measures more than 90° but less than 180°. It is larger than a right angle.</p>
            </div>
            
            <div class="angle-types card p-4 mb-4">
                <h4>Straight Angle</h4>
                <p>An angle that measures exactly 180°. It looks like a straight line.</p>
            </div>
            
            <div class="interactive-box card p-4 mb-4">
                <h4>Interactive Activity</h4>
                <p>Try to find examples of different angles around you:</p>
                <ul>
                    <li>Right angles: Corners of books, doors, windows</li>
                    <li>Acute angles: Tips of scissors, pizza slices</li>
                    <li>Obtuse angles: Open book less than flat, clock hands at certain times</li>
                </ul>
            </div>
        </div>
    `,
    // Class 7 - Chapter 6 (Triangles)
    'c7-ch6-l1': `
        <div class="lesson-content">
            <h2>Medians of a Triangle</h2>
            <p class="mb-4">A median of a triangle is a line segment joining a vertex to the midpoint of the opposite side.</p>
            
            <h3>What is a Median?</h3>
            <p class="mb-4">In any triangle, you can draw three medians - one from each vertex. All three medians meet at a point called the centroid.</p>
            
            <h3>Properties of Medians</h3>
            <ul class="mb-4">
                <li>A triangle has 3 medians</li>
                <li>The medians always meet at a single point (centroid)</li>
                <li>The centroid divides each median in a 2:1 ratio</li>
                <li>The centroid is the center of gravity of the triangle</li>
            </ul>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example</h4>
                <p>In triangle ABC, if you draw a median from vertex A to the midpoint of BC, this line segment is the median from A.</p>
            </div>
            
            <h3>How to Draw a Median</h3>
            <ol>
                <li>Identify the vertex from which you want to draw the median</li>
                <li>Find the midpoint of the opposite side</li>
                <li>Draw a line segment connecting the vertex to the midpoint</li>
            </ol>
        </div>
    `,
    'c7-ch6-l6': `
        <div class="lesson-content">
            <h2>Pythagoras Property</h2>
            <p class="mb-4">Pythagoras theorem is one of the most important theorems in geometry. It applies to right-angled triangles.</p>
            
            <h3>The Theorem</h3>
            <div class="theorem-box card p-4 mb-4" style="background: var(--bg-secondary); border-left: 4px solid var(--primary);">
                <strong>Pythagoras Theorem:</strong> In a right-angled triangle, the square of the hypotenuse (the side opposite the right angle) is equal to the sum of the squares of the other two sides.
            </div>
            
            <h3>Formula</h3>
            <p class="mb-4">If a and b are the two shorter sides, and c is the hypotenuse:</p>
            <div class="formula-box card p-4 mb-4">
                <code>a² + b² = c²</code>
            </div>
            
            <h3>Example</h3>
            <div class="example-box card p-4 mb-4">
                <h4>Find the hypotenuse</h4>
                <p>If a = 3 and b = 4, then:</p>
                <p>c² = 3² + 4² = 9 + 16 = 25</p>
                <p>c = √25 = 5</p>
            </div>
            
            <h3>Applications</h3>
            <ul>
                <li>Finding the diagonal of a rectangle</li>
                <li>Calculating distances</li>
                <li>Construction and engineering</li>
                <li>Navigation</li>
            </ul>
        </div>
    `,
    // Class 8 - Chapter 15 (Graphs)
    'c8-ch15-l1': `
        <div class="lesson-content">
            <h2>Bar Graph</h2>
            <p class="mb-4">A bar graph is a visual representation of data using rectangular bars. The length or height of each bar represents the value of the data.</p>
            
            <h3>When to Use Bar Graphs</h3>
            <ul class="mb-4">
                <li>To compare different categories of data</li>
                <li>To show changes over time (with time on x-axis)</li>
                <li>To display discrete data</li>
            </ul>
            
            <h3>Parts of a Bar Graph</h3>
            <ul class="mb-4">
                <li><strong>Title:</strong> Describes what the graph shows</li>
                <li><strong>Axes:</strong> Horizontal (x-axis) and vertical (y-axis)</li>
                <li><strong>Labels:</strong> Names of the axes and categories</li>
                <li><strong>Scale:</strong> The values represented by the units on axes</li>
                <li><strong>Bars:</strong> The rectangular bars representing data</li>
            </ul>
            
            <h3>How to Draw a Bar Graph</h3>
            <ol>
                <li>Choose a suitable scale for the axes</li>
                <li>Draw the axes and label them</li>
                <li>Draw the bars according to the data</li>
                <li>Add a title to the graph</li>
            </ol>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example</h4>
                <p>To show the number of students in each class, you could use a bar graph with class names on the x-axis and number of students on the y-axis.</p>
            </div>
        </div>
    `,
    // Class 9 - Chapter 3 (Coordinate Geometry)
    'c9-ch3-l2': `
        <div class="lesson-content">
            <h2>Cartesian System</h2>
            <p class="mb-4">The Cartesian coordinate system is a way to locate points in a plane using two perpendicular lines called axes.</p>
            
            <h3>Components of Cartesian System</h3>
            <ul class="mb-4">
                <li><strong>X-axis:</strong> The horizontal line</li>
                <li><strong>Y-axis:</strong> The vertical line</li>
                <li><strong>Origin:</strong> The point where x-axis and y-axis intersect (0, 0)</li>
                <li><strong>Quadrants:</strong> The four parts created by the axes</li>
            </ul>
            
            <h3>Quadrants</h3>
            <div class="quadrants-box card p-4 mb-4">
                <ul>
                    <li><strong>First Quadrant:</strong> (+, +) - both x and y are positive</li>
                    <li><strong>Second Quadrant:</strong> (-, +) - x is negative, y is positive</li>
                    <li><strong>Third Quadrant:</strong> (-, -) - both x and y are negative</li>
                    <li><strong>Fourth Quadrant:</strong> (+, -) - x is positive, y is negative</li>
                </ul>
            </div>
            
            <h3>Coordinates</h3>
            <p class="mb-4">Every point in the plane can be represented by an ordered pair (x, y), where:</p>
            <ul>
                <li>x is the distance from the y-axis (horizontal)</li>
                <li>y is the distance from the x-axis (vertical)</li>
            </ul>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example</h4>
                <p>The point (3, 4) is located 3 units to the right of the y-axis and 4 units above the x-axis.</p>
            </div>
        </div>
    `,
    // Class 10 - Chapter 8 (Trigonometry)
    'c10-ch8-l1': `
        <div class="lesson-content">
            <h2>Trigonometric Ratios</h2>
            <p class="mb-4">Trigonometric ratios are ratios of the sides of a right-angled triangle with respect to its angles.</p>
            
            <h3>The Right Triangle</h3>
            <p class="mb-4">Consider a right-angled triangle ABC with right angle at C:</p>
            <ul class="mb-4">
                <li><strong>Hypotenuse:</strong> The side opposite the right angle (AB)</li>
                <li><strong>Perpendicular/Height:</strong> The side opposite the angle we're considering</li>
                <li><strong>Base:</strong> The side adjacent to the angle</li>
            </ul>
            
            <h3>Six Trigonometric Ratios</h3>
            <div class="ratios-box card p-4 mb-4">
                <ul>
                    <li><strong>sin θ:</strong> Perpendicular / Hypotenuse</li>
                    <li><strong>cos θ:</strong> Base / Hypotenuse</li>
                    <li><strong>tan θ:</strong> Perpendicular / Base</li>
                    <li><strong>cosec θ:</strong> Hypotenuse / Perpendicular</li>
                    <li><strong>sec θ:</strong> Hypotenuse / Base</li>
                    <li><strong>cot θ:</strong> Base / Perpendicular</li>
                </ul>
            </div>
            
            <h3>Key Relationships</h3>
            <div class="formula-box card p-4 mb-4">
                <ul>
                    <li>sin θ = 1/cosec θ</li>
                    <li>cos θ = 1/sec θ</li>
                    <li>tan θ = 1/cot θ</li>
                    <li>tan θ = sin θ / cos θ</li>
                </ul>
            </div>
            
            <div class="note-box p-4 mb-4" style="background: var(--bg-secondary); border-left: 4px solid var(--primary);">
                <strong>Remember:</strong> "Some People Have Curly Brown Hair Through Proper Brushing" (Sin, Per/Hyp, Cos, Base/Hyp, Tan, Per/Base)
            </div>
        </div>
    `,
    // Class 6 - Chapter 2 (Whole Numbers)
    'c6-ch2-l2': `
        <div class="lesson-content">
            <h2>Number Line</h2>
            <p class="mb-4">A number line is a visual representation of numbers on a straight line.</p>
            
            <h3>Understanding the Number Line</h3>
            <p class="mb-4">On a number line:</p>
            <ul class="mb-4">
                <li>Numbers increase as we move to the right</li>
                <li>Numbers decrease as we move to the left</li>
                <li>Each point on the line represents a number</li>
                <li>The distance between consecutive numbers is equal</li>
            </ul>
            
            <h3>Representing Whole Numbers</h3>
            <p class="mb-4">Whole numbers (0, 1, 2, 3, ...) can be represented on a number line starting from 0.</p>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example</h4>
                <p>To represent 5 on a number line, start at 0 and move 5 units to the right.</p>
            </div>
            
            <h3>Operations on Number Line</h3>
            <ul>
                <li><strong>Addition:</strong> Move to the right</li>
                <li><strong>Subtraction:</strong> Move to the left</li>
                <li><strong>Multiplication:</strong> Repeated addition (jumps)</li>
            </ul>
        </div>
    `,
    // Class 6 - Chapter 3 (Playing With Numbers)
    'c6-ch3-l2': `
        <div class="lesson-content">
            <h2>Prime and Composite Numbers</h2>
            <p class="mb-4">Numbers can be classified as prime or composite based on their factors.</p>
            
            <h3>Prime Numbers</h3>
            <p class="mb-4">A prime number has exactly two factors: 1 and the number itself.</p>
            <div class="example-box card p-4 mb-4">
                <h4>Examples of Prime Numbers</h4>
                <p>2, 3, 5, 7, 11, 13, 17, 19, 23, 29...</p>
                <p class="mt-2">Note: 2 is the only even prime number.</p>
            </div>
            
            <h3>Composite Numbers</h3>
            <p class="mb-4">A composite number has more than two factors.</p>
            <div class="example-box card p-4 mb-4">
                <h4>Examples of Composite Numbers</h4>
                <p>4 (factors: 1, 2, 4), 6 (factors: 1, 2, 3, 6), 8 (factors: 1, 2, 4, 8)</p>
            </div>
            
            <h3>Special Case: 1</h3>
            <p class="mb-4">The number 1 is neither prime nor composite. It has only one factor: itself.</p>
            
            <h3>How to Check if a Number is Prime</h3>
            <ol>
                <li>Find all factors of the number</li>
                <li>If it has exactly 2 factors, it's prime</li>
                <li>If it has more than 2 factors, it's composite</li>
            </ol>
        </div>
    `,
    // Class 6 - Chapter 6 (Integers)
    'c6-ch6-l2': `
        <div class="lesson-content">
            <h2>Integers on Number Line</h2>
            <p class="mb-4">Integers include positive numbers, negative numbers, and zero.</p>
            
            <h3>Understanding Negative Numbers</h3>
            <p class="mb-4">Negative numbers represent values less than zero. They are written with a minus (-) sign.</p>
            
            <h3>The Integer Number Line</h3>
            <p class="mb-4">On the integer number line:</p>
            <ul class="mb-4">
                <li>Zero is in the center</li>
                <li>Positive integers are to the right of zero: 1, 2, 3, ...</li>
                <li>Negative integers are to the left of zero: -1, -2, -3, ...</li>
            </ul>
            
            <div class="visual-box card p-4 mb-4">
                <h4>Visual Representation</h4>
                <p>... -3, -2, -1, 0, 1, 2, 3, ...</p>
                <p class="mt-2">← (smaller) 0 (larger) →</p>
            </div>
            
            <h3>Comparing Integers</h3>
            <ul>
                <li>Any positive integer is greater than any negative integer</li>
                <li>Zero is greater than any negative integer</li>
                <li>The farther a number is to the right, the greater it is</li>
            </ul>
        </div>
    `,
    // Class 7 - Chapter 1 (Integers)
    'c7-ch1-l4': `
        <div class="lesson-content">
            <h2>Division of Integers</h2>
            <p class="mb-4">Division of integers follows specific rules based on the signs of the numbers.</p>
            
            <h3>Rules for Division</h3>
            <div class="rules-box card p-4 mb-4">
                <ul>
                    <li><strong>Positive ÷ Positive = Positive</strong><br>Example: 12 ÷ 3 = 4</li>
                    <li><strong>Negative ÷ Negative = Positive</strong><br>Example: (-12) ÷ (-3) = 4</li>
                    <li><strong>Positive ÷ Negative = Negative</strong><br>Example: 12 ÷ (-3) = -4</li>
                    <li><strong>Negative ÷ Positive = Negative</strong><br>Example: (-12) ÷ 3 = -4</li>
                </ul>
            </div>
            
            <h3>Key Points</h3>
            <ul class="mb-4">
                <li>Division by zero is not defined</li>
                <li>Division of a number by itself gives 1</li>
                <li>Division of a number by 1 gives the number itself</li>
            </ul>
            
            <div class="note-box p-4 mb-4" style="background: var(--bg-secondary); border-left: 4px solid var(--primary);">
                <strong>Remember:</strong> The sign rules for division are the same as multiplication. Same signs give positive, different signs give negative.
            </div>
        </div>
    `,
    // Class 7 - Chapter 9 (Rational Numbers)
    'c7-ch9-l3': `
        <div class="lesson-content">
            <h2>Rational Numbers on Number Line</h2>
            <p class="mb-4">Rational numbers can be represented on a number line just like integers.</p>
            
            <h3>What is a Rational Number?</h3>
            <p class="mb-4">A rational number is any number that can be expressed as a fraction p/q where p and q are integers and q ≠ 0.</p>
            
            <h3>Representing Positive Rational Numbers</h3>
            <p class="mb-4">To represent a positive rational number like 3/4:</p>
            <ol class="mb-4">
                <li>Divide the space between 0 and 1 into 4 equal parts</li>
                <li>Mark the 3rd part from 0</li>
            </ol>
            
            <h3>Representing Negative Rational Numbers</h3>
            <p class="mb-4">Negative rational numbers are represented to the left of zero on the number line.</p>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example</h4>
                <p>To represent -2/3, divide the space between 0 and -1 into 3 equal parts and mark the 2nd part from 0.</p>
            </div>
            
            <h3>Equivalent Rational Numbers</h3>
            <p>Rational numbers that have the same value but different forms are called equivalent rational numbers.</p>
        </div>
    `,
    // Class 8 - Chapter 1 (Rational Numbers)
    'c8-ch1-l1': `
        <div class="lesson-content">
            <h2>Properties of Rational Numbers</h2>
            <p class="mb-4">Rational numbers follow specific properties when we perform operations on them.</p>
            
            <h3>Closure Property</h3>
            <p class="mb-4">Rational numbers are closed under addition, subtraction, and multiplication, but not under division.</p>
            
            <h3>Commutative Property</h3>
            <p class="mb-4">For any two rational numbers a and b:</p>
            <ul class="mb-4">
                <li>a + b = b + a (Addition is commutative)</li>
                <li>a × b = b × a (Multiplication is commutative)</li>
                <li>a - b ≠ b - a (Subtraction is not commutative)</li>
                <li>a ÷ b ≠ b ÷ a (Division is not commutative)</li>
            </ul>
            
            <h3>Associative Property</h3>
            <p class="mb-4">For any three rational numbers a, b, and c:</p>
            <ul class="mb-4">
                <li>(a + b) + c = a + (b + c)</li>
                <li>(a × b) × c = a × (b × c)</li>
            </ul>
            
            <h3>Distributive Property</h3>
            <p>For any three rational numbers a, b, and c:</p>
            <p>a × (b + c) = a × b + a × c</p>
        </div>
    `,
    // Class 8 - Chapter 2 (Linear Equations)
    'c8-ch2-l1': `
        <div class="lesson-content">
            <h2>Solving Equations with Variables on One Side</h2>
            <p class="mb-4">Linear equations can be solved by isolating the variable on one side.</p>
            
            <h3>Steps to Solve Linear Equations</h3>
            <ol class="mb-4">
                <li>Remove brackets by expanding</li>
                <li>Bring all variable terms to one side</li>
                <li>Bring all constant terms to the other side</li>
                <li>Simplify both sides</li>
                <li>Divide by the coefficient of the variable</li>
            </ol>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example: Solve 2x + 5 = 13</h4>
                <p>Step 1: Subtract 5 from both sides<br>2x = 13 - 5<br>2x = 8</p>
                <p class="mt-2">Step 2: Divide both sides by 2<br>x = 8/2<br>x = 4</p>
            </div>
            
            <h3>Verification</h3>
            <p>Always verify your answer by substituting it back into the original equation.</p>
        </div>
    `,
    // Class 9 - Chapter 1 (Number Systems)
    'c9-ch1-l2': `
        <div class="lesson-content">
            <h2>Irrational Numbers</h2>
            <p class="mb-4">Irrational numbers cannot be expressed as a simple fraction p/q.</p>
            
            <h3>What are Irrational Numbers?</h3>
            <p class="mb-4">An irrational number is a number that cannot be written as a ratio of two integers. Its decimal representation is non-terminating and non-repeating.</p>
            
            <h3>Examples of Irrational Numbers</h3>
            <div class="example-box card p-4 mb-4">
                <ul>
                    <li>√2 ≈ 1.41421356...</li>
                    <li>√3 ≈ 1.7320508...</li>
                    <li>π ≈ 3.14159265...</li>
                    <li>e ≈ 2.7182818...</li>
                </ul>
            </div>
            
            <h3>Properties of Irrational Numbers</h3>
            <ul>
                <li>They are non-terminating, non-repeating decimals</li>
                <li>They cannot be expressed as fractions</li>
                <li>The sum of a rational and irrational number is irrational</li>
                <li>The product of a non-zero rational and irrational number is irrational</li>
            </ul>
        </div>
    `,
    // Class 9 - Chapter 2 (Polynomials)
    'c9-ch2-l3': `
        <div class="lesson-content">
            <h2>Remainder Theorem</h2>
            <p class="mb-4">The Remainder Theorem provides a quick way to find the remainder when a polynomial is divided by a linear factor.</p>
            
            <h3>The Theorem</h3>
            <div class="theorem-box card p-4 mb-4">
                <p>If a polynomial p(x) is divided by (x - a), then the remainder is p(a).</p>
            </div>
            
            <h3>How to Use the Remainder Theorem</h3>
            <ol class="mb-4">
                <li>Identify the divisor in the form (x - a)</li>
                <li>Find the value of 'a'</li>
                <li>Substitute x = a into the polynomial p(x)</li>
                <li>The result is the remainder</li>
            </ol>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example</h4>
                <p>Find the remainder when p(x) = x² + 3x - 4 is divided by (x - 2)</p>
                <p class="mt-2">Here, a = 2</p>
                <p>p(2) = (2)² + 3(2) - 4 = 4 + 6 - 4 = 6</p>
                <p class="mt-2">Therefore, the remainder is 6.</p>
            </div>
        </div>
    `,
    // Class 10 - Chapter 1 (Real Numbers)
    'c10-ch1-l2': `
        <div class="lesson-content">
            <h2>Fundamental Theorem of Arithmetic</h2>
            <p class="mb-4">Every composite number can be expressed as a product of prime numbers in a unique way.</p>
            
            <h3>The Theorem</h3>
            <div class="theorem-box card p-4 mb-4">
                <p>Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.</p>
            </div>
            
            <h3>Prime Factorisation</h3>
            <p class="mb-4">To find the prime factorisation of a number:</p>
            <ol class="mb-4">
                <li>Divide the number by the smallest prime (2)</li>
                <li>Continue dividing by primes until you get 1</li>
                <li>Write all the prime factors as a product</li>
            </ol>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example: Prime Factorisation of 420</h4>
                <p>420 = 2 × 210 = 2 × 2 × 105 = 2² × 3 × 35 = 2² × 3 × 5 × 7</p>
                <p class="mt-2">So, 420 = 2² × 3 × 5 × 7</p>
            </div>
            
            <h3>Applications</h3>
            <ul>
                <li>Finding HCF and LCM</li>
                <li>Determining if a number is a perfect square</li>
                <li>Simplifying fractions</li>
            </ul>
        </div>
    `,
    // Class 10 - Chapter 4 (Quadratic Equations)
    'c10-ch4-l4': `
        <div class="lesson-content">
            <h2>Quadratic Formula</h2>
            <p class="mb-4">The quadratic formula provides a universal method to solve any quadratic equation.</p>
            
            <h3>The Formula</h3>
            <div class="formula-box card p-4 mb-4">
                <p>For the quadratic equation ax² + bx + c = 0:</p>
                <p class="mt-2">x = (-b ± √(b² - 4ac)) / 2a</p>
            </div>
            
            <h3>Discriminant</h3>
            <p class="mb-4">The expression b² - 4ac is called the discriminant (D). It tells us about the nature of the roots:</p>
            <ul class="mb-4">
                <li>If D > 0: Two distinct real roots</li>
                <li>If D = 0: One real root (repeated)</li>
                <li>If D < 0: No real roots</li>
            </ul>
            
            <div class="example-box card p-4 mb-4">
                <h4>Example: Solve x² - 5x + 6 = 0</h4>
                <p>Here, a = 1, b = -5, c = 6</p>
                <p class="mt-2">D = (-5)² - 4(1)(6) = 25 - 24 = 1</p>
                <p class="mt-2">x = (5 ± √1) / 2 = (5 ± 1) / 2</p>
                <p class="mt-2">x₁ = 6/2 = 3, x₂ = 4/2 = 2</p>
            </div>
        </div>
    `
};
