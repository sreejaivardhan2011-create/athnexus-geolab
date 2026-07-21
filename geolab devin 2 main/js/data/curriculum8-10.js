// GeoLab Curriculum Data - Classes 8, 9, 10
// Complete CBSE NCERT curriculum

export const CURRICULUM_8_9_10 = {
    class8: {
        class: 8,
        name: 'Class 8',
        chapters: [
            {
                id: 'c8-ch1',
                number: 1,
                title: 'Rational Numbers',
                description: 'Properties and operations with rational numbers',
                icon: '🔢',
                lessons: [
                    { id: 'c8-ch1-l1', title: 'Properties of Rational Numbers', type: 'theory' },
                    { id: 'c8-ch1-l2', title: 'Distributivity', type: 'theory' },
                    { id: 'c8-ch1-l3', title: 'Representation on Number Line', type: 'interactive' },
                    { id: 'c8-ch1-l4', title: 'Rational Numbers Between', type: 'theory' },
                    { id: 'c8-ch1-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'rational-lab'
            },
            {
                id: 'c8-ch2',
                number: 2,
                title: 'Linear Equations in One Variable',
                description: 'Solving linear equations',
                icon: '⚖️',
                lessons: [
                    { id: 'c8-ch2-l1', title: 'Simple Equations', type: 'theory' },
                    { id: 'c8-ch2-l2', title: 'Applications', type: 'theory' },
                    { id: 'c8-ch2-l3', title: 'Variables on Both Sides', type: 'theory' },
                    { id: 'c8-ch2-l4', title: 'Reducing to Simple Form', type: 'theory' },
                    { id: 'c8-ch2-l5', title: 'Applications to Practical Problems', type: 'theory' },
                    { id: 'c8-ch2-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'equation-lab'
            },
            {
                id: 'c8-ch3',
                number: 3,
                title: 'Understanding Quadrilaterals',
                description: 'Properties of quadrilaterals',
                icon: '🔷',
                lessons: [
                    { id: 'c8-ch3-l1', title: 'Polygons', type: 'theory' },
                    { id: 'c8-ch3-l2', title: 'Sum of Angles', type: 'theory' },
                    { id: 'c8-ch3-l3', title: 'Kinds of Quadrilaterals', type: 'theory' },
                    { id: 'c8-ch3-l4', title: 'Parallelogram Properties', type: 'theory' },
                    { id: 'c8-ch3-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'quadrilateral-lab'
            },
            {
                id: 'c8-ch4',
                number: 4,
                title: 'Practical Geometry',
                description: 'Construction of quadrilaterals',
                icon: '📐',
                lessons: [
                    { id: 'c8-ch4-l1', title: 'Construction Introduction', type: 'theory' },
                    { id: 'c8-ch4-l2', title: 'When Four Sides and One Diagonal', type: 'interactive' },
                    { id: 'c8-ch4-l3', title: 'When Two Diagonals and Three Sides', type: 'interactive' },
                    { id: 'c8-ch4-l4', title: 'When Two Adjacent Sides and Three Angles', type: 'interactive' },
                    { id: 'c8-ch4-l5', title: 'Special Cases', type: 'interactive' },
                    { id: 'c8-ch4-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'construction-lab'
            },
            {
                id: 'c8-ch5',
                number: 5,
                title: 'Data Handling',
                description: 'Advanced data analysis',
                icon: '📊',
                lessons: [
                    { id: 'c8-ch5-l1', title: 'Organising Data', type: 'theory' },
                    { id: 'c8-ch5-l2', title: 'Grouping Data', type: 'theory' },
                    { id: 'c8-ch5-l3', title: 'Circle Graph or Pie Chart', type: 'interactive' },
                    { id: 'c8-ch5-l4', title: 'Chance and Probability', type: 'theory' },
                    { id: 'c8-ch5-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'data-lab'
            },
            {
                id: 'c8-ch6',
                number: 6,
                title: 'Squares and Square Roots',
                description: 'Understanding squares and roots',
                icon: '🔢',
                lessons: [
                    { id: 'c8-ch6-l1', title: 'Properties of Square Numbers', type: 'theory' },
                    { id: 'c8-ch6-l2', title: 'Finding Square Roots', type: 'theory' },
                    { id: 'c8-ch6-l3', title: 'Square Roots by Prime Factorisation', type: 'theory' },
                    { id: 'c8-ch6-l4', title: 'Long Division Method', type: 'theory' },
                    { id: 'c8-ch6-l5', title: 'Square Roots of Decimals', type: 'theory' },
                    { id: 'c8-ch6-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'roots-lab'
            },
            {
                id: 'c8-ch7',
                number: 7,
                title: 'Cubes and Cube Roots',
                description: 'Understanding cubes and cube roots',
                icon: '🔢',
                lessons: [
                    { id: 'c8-ch7-l1', title: 'Introduction to Cubes', type: 'theory' },
                    { id: 'c8-ch7-l2', title: 'Finding Cube Roots', type: 'theory' },
                    { id: 'c8-ch7-l3', title: 'Cube Root by Prime Factorisation', type: 'theory' },
                    { id: 'c8-ch7-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'roots-lab'
            },
            {
                id: 'c8-ch8',
                number: 8,
                title: 'Comparing Quantities',
                description: 'Percentages, profit, loss, and compound interest',
                icon: '📊',
                lessons: [
                    { id: 'c8-ch8-l1', title: 'Recalling Ratios and Percentages', type: 'theory' },
                    { id: 'c8-ch8-l2', title: 'Finding Discounts', type: 'theory' },
                    { id: 'c8-ch8-l3', title: 'Sales Tax and VAT', type: 'theory' },
                    { id: 'c8-ch8-l4', title: 'Compound Interest', type: 'theory' },
                    { id: 'c8-ch8-l5', title: 'Applications', type: 'theory' },
                    { id: 'c8-ch8-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'percentage-lab'
            },
            {
                id: 'c8-ch9',
                number: 9,
                title: 'Algebraic Expressions and Identities',
                description: 'Advanced algebraic expressions',
                icon: '✖️',
                lessons: [
                    { id: 'c8-ch9-l1', title: 'Expressions Review', type: 'theory' },
                    { id: 'c8-ch9-l2', title: 'Addition and Subtraction', type: 'theory' },
                    { id: 'c8-ch9-l3', title: 'Multiplication', type: 'theory' },
                    { id: 'c8-ch9-l4', title: 'Standard Identities', type: 'theory' },
                    { id: 'c8-ch9-l5', title: 'Applications', type: 'theory' },
                    { id: 'c8-ch9-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'algebra-lab'
            },
            {
                id: 'c8-ch10',
                number: 10,
                title: 'Visualising Solid Shapes',
                description: '3D geometry',
                icon: '🔷',
                lessons: [
                    { id: 'c8-ch10-l1', title: 'Views of 3D Shapes', type: 'theory' },
                    { id: 'c8-ch10-l2', title: 'Mapping Space', type: 'theory' },
                    { id: 'c8-ch10-l3', title: 'Faces, Edges, Vertices', type: 'theory' },
                    { id: 'c8-ch10-l4', title: 'Euler Formula', type: 'theory' },
                    { id: 'c8-ch10-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: '3d-lab'
            },
            {
                id: 'c8-ch11',
                number: 11,
                title: 'Mensuration',
                description: 'Area and volume of solids',
                icon: '📏',
                lessons: [
                    { id: 'c8-ch11-l1', title: 'Area of Special Quadrilaterals', type: 'theory' },
                    { id: 'c8-ch11-l2', title: 'Area of Polygon', type: 'theory' },
                    { id: 'c8-ch11-l3', title: 'Surface Area of Cuboid', type: 'theory' },
                    { id: 'c8-ch11-l4', title: 'Surface Area of Cylinder', type: 'theory' },
                    { id: 'c8-ch11-l5', title: 'Volume', type: 'theory' },
                    { id: 'c8-ch11-l6', title: 'Volume of Cylinder', type: 'theory' },
                    { id: 'c8-ch11-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'mensuration-lab'
            },
            {
                id: 'c8-ch12',
                number: 12,
                title: 'Exponents and Powers',
                description: 'Advanced exponent rules',
                icon: '🔢',
                lessons: [
                    { id: 'c8-ch12-l1', title: 'Powers with Negative Exponents', type: 'theory' },
                    { id: 'c8-ch12-l2', title: 'Laws of Exponents', type: 'theory' },
                    { id: 'c8-ch12-l3', title: 'Use of Exponents', type: 'theory' },
                    { id: 'c8-ch12-l4', title: 'Scientific Notation', type: 'theory' },
                    { id: 'c8-ch12-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'exponent-lab'
            },
            {
                id: 'c8-ch13',
                number: 13,
                title: 'Direct and Inverse Proportion',
                description: 'Understanding proportionality',
                icon: '⚖️',
                lessons: [
                    { id: 'c8-ch13-l1', title: 'Direct Proportion', type: 'theory' },
                    { id: 'c8-ch13-l2', title: 'Inverse Proportion', type: 'theory' },
                    { id: 'c8-ch13-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'ratio-lab'
            },
            {
                id: 'c8-ch14',
                number: 14,
                title: 'Factorisation',
                description: 'Algebraic factorisation',
                icon: '✖️',
                lessons: [
                    { id: 'c8-ch14-l1', title: 'Factors of Natural Numbers', type: 'theory' },
                    { id: 'c8-ch14-l2', title: 'Factorisation by Regrouping', type: 'theory' },
                    { id: 'c8-ch14-l3', title: 'Factorisation Using Identities', type: 'theory' },
                    { id: 'c8-ch14-l4', title: 'Division of Algebraic Expressions', type: 'theory' },
                    { id: 'c8-ch14-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'algebra-lab'
            },
            {
                id: 'c8-ch15',
                number: 15,
                title: 'Introduction to Graphs',
                description: 'Coordinate geometry basics',
                icon: '📈',
                lessons: [
                    { id: 'c8-ch15-l1', title: 'Bar Graph', type: 'interactive' },
                    { id: 'c8-ch15-l2', title: 'Pie Graph', type: 'interactive' },
                    { id: 'c8-ch15-l3', title: 'Histogram', type: 'interactive' },
                    { id: 'c8-ch15-l4', title: 'Line Graph', type: 'interactive' },
                    { id: 'c8-ch15-l5', title: 'Linear Graphs', type: 'interactive' },
                    { id: 'c8-ch15-l6', title: 'Applications', type: 'theory' },
                    { id: 'c8-ch15-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'graph-lab'
            },
            {
                id: 'c8-ch16',
                number: 16,
                title: 'Playing with Numbers',
                description: 'Number puzzles and games',
                icon: '🎮',
                lessons: [
                    { id: 'c8-ch16-l1', title: 'Numbers in General Form', type: 'theory' },
                    { id: 'c8-ch16-l2', title: 'Tests of Divisibility', type: 'theory' },
                    { id: 'c8-ch16-l3', title: 'Cryptarithms', type: 'interactive' },
                    { id: 'c8-ch16-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'puzzle-lab'
            }
        ]
    },
    class9: {
        class: 9,
        name: 'Class 9',
        chapters: [
            {
                id: 'c9-ch1',
                number: 1,
                title: 'Number Systems',
                description: 'Real numbers and their properties',
                icon: '🔢',
                lessons: [
                    { id: 'c9-ch1-l1', title: 'Introduction to Number Systems', type: 'theory' },
                    { id: 'c9-ch1-l2', title: 'Irrational Numbers', type: 'theory' },
                    { id: 'c9-ch1-l3', title: 'Real Numbers', type: 'theory' },
                    { id: 'c9-ch1-l4', title: 'Operations on Real Numbers', type: 'theory' },
                    { id: 'c9-ch1-l5', title: 'Laws of Exponents', type: 'theory' },
                    { id: 'c9-ch1-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'number-lab'
            },
            {
                id: 'c9-ch2',
                number: 2,
                title: 'Polynomials',
                description: 'Algebraic polynomials',
                icon: '✖️',
                lessons: [
                    { id: 'c9-ch2-l1', title: 'Introduction to Polynomials', type: 'theory' },
                    { id: 'c9-ch2-l2', title: 'Zeros of Polynomial', type: 'theory' },
                    { id: 'c9-ch2-l3', title: 'Remainder Theorem', type: 'theory' },
                    { id: 'c9-ch2-l4', title: 'Factorisation', type: 'theory' },
                    { id: 'c9-ch2-l5', title: 'Algebraic Identities', type: 'theory' },
                    { id: 'c9-ch2-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'algebra-lab'
            },
            {
                id: 'c9-ch3',
                number: 3,
                title: 'Coordinate Geometry',
                description: 'Cartesian coordinate system',
                icon: '📈',
                lessons: [
                    { id: 'c9-ch3-l1', title: 'Introduction to Coordinate Geometry', type: 'theory' },
                    { id: 'c9-ch3-l2', title: 'Cartesian System', type: 'interactive' },
                    { id: 'c9-ch3-l3', title: 'Plotting Points', type: 'interactive' },
                    { id: 'c9-ch3-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'coordinate-lab'
            },
            {
                id: 'c9-ch4',
                number: 4,
                title: 'Linear Equations in Two Variables',
                description: 'Solving linear equations with two variables',
                icon: '⚖️',
                lessons: [
                    { id: 'c9-ch4-l1', title: 'Linear Equations', type: 'theory' },
                    { id: 'c9-ch4-l2', title: 'Solution of Equation', type: 'theory' },
                    { id: 'c9-ch4-l3', title: 'Graph of Linear Equation', type: 'interactive' },
                    { id: 'c9-ch4-l4', title: 'Equations of Lines', type: 'theory' },
                    { id: 'c9-ch4-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'graph-lab'
            },
            {
                id: 'c9-ch5',
                number: 5,
                title: 'Introduction to Euclid Geometry',
                description: 'Foundations of geometry',
                icon: '📐',
                lessons: [
                    { id: 'c9-ch5-l1', title: 'Euclid Geometry', type: 'theory' },
                    { id: 'c9-ch5-l2', title: 'Euclid Definitions', type: 'theory' },
                    { id: 'c9-ch5-l3', title: 'Euclid Axioms', type: 'theory' },
                    { id: 'c9-ch5-l4', title: 'Euclid Postulates', type: 'theory' },
                    { id: 'c9-ch5-l5', title: 'Equivalent Versions', type: 'theory' },
                    { id: 'c9-ch5-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'geometry-lab'
            },
            {
                id: 'c9-ch6',
                number: 6,
                title: 'Lines and Angles',
                description: 'Geometry of lines and angles',
                icon: '📐',
                lessons: [
                    { id: 'c9-ch6-l1', title: 'Basic Terms', type: 'theory' },
                    { id: 'c9-ch6-l2', title: 'Intersecting Lines', type: 'theory' },
                    { id: 'c9-ch6-l3', title: 'Parallel Lines', type: 'theory' },
                    { id: 'c9-ch6-l4', title: 'Angle Sum Property', type: 'theory' },
                    { id: 'c9-ch6-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'geometry-lab'
            },
            {
                id: 'c9-ch7',
                number: 7,
                title: 'Triangles',
                description: 'Comprehensive triangle geometry',
                icon: '🔺',
                lessons: [
                    { id: 'c9-ch7-l1', title: 'Congruence of Triangles', type: 'theory' },
                    { id: 'c9-ch7-l2', title: 'Criteria for Congruence', type: 'theory' },
                    { id: 'c9-ch7-l3', title: 'Inequalities in Triangle', type: 'theory' },
                    { id: 'c9-ch7-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'triangle-lab'
            },
            {
                id: 'c9-ch8',
                number: 8,
                title: 'Quadrilaterals',
                description: 'Properties of quadrilaterals',
                icon: '🔷',
                lessons: [
                    { id: 'c9-ch8-l1', title: 'Angle Sum Property', type: 'theory' },
                    { id: 'c9-ch8-l2', title: 'Types of Quadrilaterals', type: 'theory' },
                    { id: 'c9-ch8-l3', title: 'Properties of Parallelogram', type: 'theory' },
                    { id: 'c9-ch8-l4', title: 'Mid-Point Theorem', type: 'theory' },
                    { id: 'c9-ch8-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'quadrilateral-lab'
            },
            {
                id: 'c9-ch9',
                number: 9,
                title: 'Circles',
                description: 'Circle geometry',
                icon: '⭕',
                lessons: [
                    { id: 'c9-ch9-l1', title: 'Circle and Terms', type: 'theory' },
                    { id: 'c9-ch9-l2', title: 'Angle Subtended by Chord', type: 'theory' },
                    { id: 'c9-ch9-l3', title: 'Perpendicular from Centre', type: 'theory' },
                    { id: 'c9-ch9-l4', title: 'Equal Chords', type: 'theory' },
                    { id: 'c9-ch9-l5', title: 'Cyclic Quadrilaterals', type: 'theory' },
                    { id: 'c9-ch9-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'circle-lab'
            },
            {
                id: 'c9-ch10',
                number: 10,
                title: 'Heron Formula',
                description: 'Area of triangle using Heron formula',
                icon: '🔺',
                lessons: [
                    { id: 'c9-ch10-l1', title: 'Area of Triangle', type: 'theory' },
                    { id: 'c9-ch10-l2', title: 'Heron Formula', type: 'theory' },
                    { id: 'c9-ch10-l3', title: 'Applications', type: 'theory' },
                    { id: 'c9-ch10-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'mensuration-lab'
            },
            {
                id: 'c9-ch11',
                number: 11,
                title: 'Surface Areas and Volumes',
                description: '3D mensuration',
                icon: '🔷',
                lessons: [
                    { id: 'c9-ch11-l1', title: 'Surface Area of Cuboid', type: 'theory' },
                    { id: 'c9-ch11-l2', title: 'Surface Area of Cylinder', type: 'theory' },
                    { id: 'c9-ch11-l3', title: 'Surface Area of Cone', type: 'theory' },
                    { id: 'c9-ch11-l4', title: 'Surface Area of Sphere', type: 'theory' },
                    { id: 'c9-ch11-l5', title: 'Volume', type: 'theory' },
                    { id: 'c9-ch11-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'mensuration-lab'
            },
            {
                id: 'c9-ch12',
                number: 12,
                title: 'Statistics',
                description: 'Data analysis and measures',
                icon: '📊',
                lessons: [
                    { id: 'c9-ch12-l1', title: 'Introduction to Statistics', type: 'theory' },
                    { id: 'c9-ch12-l2', title: 'Collection of Data', type: 'theory' },
                    { id: 'c9-ch12-l3', title: 'Presentation of Data', type: 'theory' },
                    { id: 'c9-ch12-l4', title: 'Measures of Central Tendency', type: 'theory' },
                    { id: 'c9-ch12-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'data-lab'
            },
            {
                id: 'c9-ch13',
                number: 13,
                title: 'Probability',
                description: 'Introduction to probability',
                icon: '🎲',
                lessons: [
                    { id: 'c9-ch13-l1', title: 'Probability - Experimental Approach', type: 'theory' },
                    { id: 'c9-ch13-l2', title: 'Events', type: 'theory' },
                    { id: 'c9-ch13-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'probability-lab'
            }
        ]
    },
    class10: {
        class: 10,
        name: 'Class 10',
        chapters: [
            {
                id: 'c10-ch1',
                number: 1,
                title: 'Real Numbers',
                description: 'Advanced real number concepts',
                icon: '🔢',
                lessons: [
                    { id: 'c10-ch1-l1', title: 'Euclid Division Lemma', type: 'theory' },
                    { id: 'c10-ch1-l2', title: 'Fundamental Theorem of Arithmetic', type: 'theory' },
                    { id: 'c10-ch1-l3', title: 'Irrational Numbers', type: 'theory' },
                    { id: 'c10-ch1-l4', title: 'Decimal Expansions', type: 'theory' },
                    { id: 'c10-ch1-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'number-lab'
            },
            {
                id: 'c10-ch2',
                number: 2,
                title: 'Polynomials',
                description: 'Advanced polynomial concepts',
                icon: '✖️',
                lessons: [
                    { id: 'c10-ch2-l1', title: 'Geometric Meaning of Zeros', type: 'theory' },
                    { id: 'c10-ch2-l2', title: 'Relationship Between Zeros and Coefficients', type: 'theory' },
                    { id: 'c10-ch2-l3', title: 'Division Algorithm', type: 'theory' },
                    { id: 'c10-ch2-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'algebra-lab'
            },
            {
                id: 'c10-ch3',
                number: 3,
                title: 'Pair of Linear Equations in Two Variables',
                description: 'Solving systems of linear equations',
                icon: '⚖️',
                lessons: [
                    { id: 'c10-ch3-l1', title: 'Pair of Linear Equations', type: 'theory' },
                    { id: 'c10-ch3-l2', title: 'Graphical Method', type: 'interactive' },
                    { id: 'c10-ch3-l3', title: 'Algebraic Methods', type: 'theory' },
                    { id: 'c10-ch3-l4', title: 'Substitution Method', type: 'theory' },
                    { id: 'c10-ch3-l5', title: 'Elimination Method', type: 'theory' },
                    { id: 'c10-ch3-l6', title: 'Cross-Multiplication Method', type: 'theory' },
                    { id: 'c10-ch3-l7', title: 'Equations Reducible to Linear Form', type: 'theory' },
                    { id: 'c10-ch3-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'equation-lab'
            },
            {
                id: 'c10-ch4',
                number: 4,
                title: 'Quadratic Equations',
                description: 'Solving quadratic equations',
                icon: '✖️',
                lessons: [
                    { id: 'c10-ch4-l1', title: 'Introduction to Quadratic Equations', type: 'theory' },
                    { id: 'c10-ch4-l2', title: 'Solution by Factorisation', type: 'theory' },
                    { id: 'c10-ch4-l3', title: 'Solution by Completing Square', type: 'theory' },
                    { id: 'c10-ch4-l4', title: 'Quadratic Formula', type: 'theory' },
                    { id: 'c10-ch4-l5', title: 'Nature of Roots', type: 'theory' },
                    { id: 'c10-ch4-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'equation-lab'
            },
            {
                id: 'c10-ch5',
                number: 5,
                title: 'Arithmetic Progressions',
                description: 'Sequences and series',
                icon: '📈',
                lessons: [
                    { id: 'c10-ch5-l1', title: 'Introduction to AP', type: 'theory' },
                    { id: 'c10-ch5-l2', title: 'nth Term of AP', type: 'theory' },
                    { id: 'c10-ch5-l3', title: 'Sum of First n Terms', type: 'theory' },
                    { id: 'c10-ch5-l4', title: 'Applications', type: 'theory' },
                    { id: 'c10-ch5-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'sequence-lab'
            },
            {
                id: 'c10-ch6',
                number: 6,
                title: 'Triangles',
                description: 'Similar triangles and properties',
                icon: '🔺',
                lessons: [
                    { id: 'c10-ch6-l1', title: 'Similar Figures', type: 'theory' },
                    { id: 'c10-ch6-l2', title: 'Similarity of Triangles', type: 'theory' },
                    { id: 'c10-ch6-l3', title: 'Criteria for Similarity', type: 'theory' },
                    { id: 'c10-ch6-l4', title: 'Areas of Similar Triangles', type: 'theory' },
                    { id: 'c10-ch6-l5', title: 'Pythagoras Theorem', type: 'theory' },
                    { id: 'c10-ch6-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'triangle-lab'
            },
            {
                id: 'c10-ch7',
                number: 7,
                title: 'Coordinate Geometry',
                description: 'Advanced coordinate geometry',
                icon: '📈',
                lessons: [
                    { id: 'c10-ch7-l1', title: 'Distance Formula', type: 'theory' },
                    { id: 'c10-ch7-l2', title: 'Section Formula', type: 'theory' },
                    { id: 'c10-ch7-l3', title: 'Area of Triangle', type: 'theory' },
                    { id: 'c10-ch7-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'coordinate-lab'
            },
            {
                id: 'c10-ch8',
                number: 8,
                title: 'Introduction to Trigonometry',
                description: 'Trigonometric ratios and identities',
                icon: '📐',
                lessons: [
                    { id: 'c10-ch8-l1', title: 'Trigonometric Ratios', type: 'theory' },
                    { id: 'c10-ch8-l2', title: 'Trigonometric Ratios of Specific Angles', type: 'theory' },
                    { id: 'c10-ch8-l3', title: 'Trigonometric Identities', type: 'theory' },
                    { id: 'c10-ch8-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'trigonometry-lab'
            },
            {
                id: 'c10-ch9',
                number: 9,
                title: 'Applications of Trigonometry',
                description: 'Height and distances',
                icon: '📐',
                lessons: [
                    { id: 'c10-ch9-l1', title: 'Heights and Distances', type: 'theory' },
                    { id: 'c10-ch9-l2', title: 'Applications', type: 'theory' },
                    { id: 'c10-ch9-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'trigonometry-lab'
            },
            {
                id: 'c10-ch10',
                number: 10,
                title: 'Circles',
                description: 'Advanced circle geometry',
                icon: '⭕',
                lessons: [
                    { id: 'c10-ch10-l1', title: 'Tangent to Circle', type: 'theory' },
                    { id: 'c10-ch10-l2', title: 'Number of Tangents', type: 'theory' },
                    { id: 'c10-ch10-l3', title: 'Properties of Tangent', type: 'theory' },
                    { id: 'c10-ch10-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'circle-lab'
            },
            {
                id: 'c10-ch11',
                number: 11,
                title: 'Areas Related to Circles',
                description: 'Areas of circles and sectors',
                icon: '⭕',
                lessons: [
                    { id: 'c10-ch11-l1', title: 'Perimeter and Area of Circle', type: 'theory' },
                    { id: 'c10-ch11-l2', title: 'Areas of Sector and Segment', type: 'theory' },
                    { id: 'c10-ch11-l3', title: 'Areas of Combination', type: 'theory' },
                    { id: 'c10-ch11-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'mensuration-lab'
            },
            {
                id: 'c10-ch12',
                number: 12,
                title: 'Surface Areas and Volumes',
                description: 'Advanced 3D mensuration',
                icon: '🔷',
                lessons: [
                    { id: 'c10-ch12-l1', title: 'Surface Area of Combination', type: 'theory' },
                    { id: 'c10-ch12-l2', title: 'Volume of Combination', type: 'theory' },
                    { id: 'c10-ch12-l3', title: 'Frustum of Cone', type: 'theory' },
                    { id: 'c10-ch12-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'mensuration-lab'
            },
            {
                id: 'c10-ch13',
                number: 13,
                title: 'Statistics',
                description: 'Advanced statistics',
                icon: '📊',
                lessons: [
                    { id: 'c10-ch13-l1', title: 'Mean of Grouped Data', type: 'theory' },
                    { id: 'c10-ch13-l2', title: 'Mode of Grouped Data', type: 'theory' },
                    { id: 'c10-ch13-l3', title: 'Median of Grouped Data', type: 'theory' },
                    { id: 'c10-ch13-l4', title: 'Cumulative Frequency', type: 'theory' },
                    { id: 'c10-ch13-l5', title: 'Ogive', type: 'interactive' },
                    { id: 'c10-ch13-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'data-lab'
            },
            {
                id: 'c10-ch14',
                number: 14,
                title: 'Probability',
                description: 'Advanced probability concepts',
                icon: '🎲',
                lessons: [
                    { id: 'c10-ch14-l1', title: 'Probability - Theoretical Approach', type: 'theory' },
                    { id: 'c10-ch14-l2', title: 'Sure and Impossible Events', type: 'theory' },
                    { id: 'c10-ch14-l3', title: 'Probability of Events', type: 'theory' },
                    { id: 'c10-ch14-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'probability-lab'
            },
            {
                id: 'c10-ch15',
                number: 15,
                title: 'Mathematical Modelling & Revision',
                description: 'Mathematical modelling and revision',
                icon: '📊',
                lessons: [
                    { id: 'c10-ch15-l1', title: 'Introduction to Modelling', type: 'theory' },
                    { id: 'c10-ch15-l2', title: 'Mathematical Modelling Process', type: 'theory' },
                    { id: 'c10-ch15-l3', title: 'Revision', type: 'theory' },
                    { id: 'c10-ch15-quiz', title: 'Final Quiz', type: 'quiz' }
                ],
                lab: 'model-lab'
            }
        ]
    }
};
