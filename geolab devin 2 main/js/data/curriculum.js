// GeoLab Curriculum Data
// Complete CBSE NCERT curriculum for Classes 6-10

export const CURRICULUM = {
    class6: {
        class: 6,
        name: 'Class 6',
        chapters: [
            {
                id: 'c6-ch1',
                number: 1,
                title: 'Knowing Our Numbers',
                description: 'Learn about large numbers, place value, and number systems',
                icon: '🔢',
                lessons: [
                    { id: 'c6-ch1-l1', title: 'Introduction to Numbers', type: 'theory' },
                    { id: 'c6-ch1-l2', title: 'Place Value System', type: 'theory' },
                    { id: 'c6-ch1-l3', title: 'Comparing Numbers', type: 'theory' },
                    { id: 'c6-ch1-l4', title: 'Large Numbers in Practice', type: 'interactive' },
                    { id: 'c6-ch1-l5', title: 'Estimation', type: 'theory' },
                    { id: 'c6-ch1-l6', title: 'Using Brackets', type: 'theory' },
                    { id: 'c6-ch1-l7', title: 'Roman Numerals', type: 'theory' },
                    { id: 'c6-ch1-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'number-lab'
            },
            {
                id: 'c6-ch2',
                number: 2,
                title: 'Whole Numbers',
                description: 'Understanding whole numbers and their properties',
                icon: '➕',
                lessons: [
                    { id: 'c6-ch2-l1', title: 'Introduction to Whole Numbers', type: 'theory' },
                    { id: 'c6-ch2-l2', title: 'Number Line', type: 'interactive' },
                    { id: 'c6-ch2-l3', title: 'Properties of Whole Numbers', type: 'theory' },
                    { id: 'c6-ch2-l4', title: 'Patterns in Whole Numbers', type: 'theory' },
                    { id: 'c6-ch2-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'number-line-lab'
            },
            {
                id: 'c6-ch3',
                number: 3,
                title: 'Playing With Numbers',
                description: 'Explore factors, multiples, and divisibility rules',
                icon: '🎮',
                lessons: [
                    { id: 'c6-ch3-l1', title: 'Factors and Multiples', type: 'theory' },
                    { id: 'c6-ch3-l2', title: 'Prime and Composite Numbers', type: 'theory' },
                    { id: 'c6-ch3-l3', title: 'Tests for Divisibility', type: 'theory' },
                    { id: 'c6-ch3-l4', title: 'Common Factors and Multiples', type: 'theory' },
                    { id: 'c6-ch3-l5', title: 'Prime Factorisation', type: 'theory' },
                    { id: 'c6-ch3-l6', title: 'Highest Common Factor', type: 'theory' },
                    { id: 'c6-ch3-l7', title: 'Lowest Common Multiple', type: 'theory' },
                    { id: 'c6-ch3-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'factors-lab'
            },
            {
                id: 'c6-ch4',
                number: 4,
                title: 'Basic Geometrical Ideas',
                description: 'Introduction to points, lines, and shapes',
                icon: '📐',
                lessons: [
                    { id: 'c6-ch4-l1', title: 'Points, Lines and Curves', type: 'theory' },
                    { id: 'c6-ch4-l2', title: 'Line Segments and Rays', type: 'theory' },
                    { id: 'c6-ch4-l3', title: 'Angles', type: 'interactive' },
                    { id: 'c6-ch4-l4', title: 'Polygons', type: 'theory' },
                    { id: 'c6-ch4-l5', title: 'Triangles', type: 'theory' },
                    { id: 'c6-ch4-l6', title: 'Quadrilaterals', type: 'theory' },
                    { id: 'c6-ch4-l7', title: 'Circles', type: 'theory' },
                    { id: 'c6-ch4-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'geometry-lab'
            },
            {
                id: 'c6-ch5',
                number: 5,
                title: 'Understanding Elementary Shapes',
                description: 'Learn about 2D and 3D shapes',
                icon: '🔷',
                lessons: [
                    { id: 'c6-ch5-l1', title: 'Measuring Line Segments', type: 'theory' },
                    { id: 'c6-ch5-l2', title: 'Angles - Right and Straight', type: 'theory' },
                    { id: 'c6-ch5-l3', title: 'Angles - Acute, Obtuse and Reflex', type: 'theory' },
                    { id: 'c6-ch5-l4', title: 'Measuring Angles', type: 'interactive' },
                    { id: 'c6-ch5-l5', title: 'Perpendicular Lines', type: 'theory' },
                    { id: 'c6-ch5-l6', title: 'Classification of Triangles', type: 'theory' },
                    { id: 'c6-ch5-l7', title: 'Quadrilaterals', type: 'theory' },
                    { id: 'c6-ch5-l8', title: '3D Shapes', type: 'theory' },
                    { id: 'c6-ch5-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'shapes-lab'
            },
            {
                id: 'c6-ch6',
                number: 6,
                title: 'Integers',
                description: 'Understanding positive and negative numbers',
                icon: '🔢',
                lessons: [
                    { id: 'c6-ch6-l1', title: 'Introduction to Integers', type: 'theory' },
                    { id: 'c6-ch6-l2', title: 'Integers on Number Line', type: 'interactive' },
                    { id: 'c6-ch6-l3', title: 'Addition of Integers', type: 'theory' },
                    { id: 'c6-ch6-l4', title: 'Subtraction of Integers', type: 'theory' },
                    { id: 'c6-ch6-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'integer-lab'
            },
            {
                id: 'c6-ch7',
                number: 7,
                title: 'Fractions',
                description: 'Learn about fractions and their operations',
                icon: '🍰',
                lessons: [
                    { id: 'c6-ch7-l1', title: 'Introduction to Fractions', type: 'theory' },
                    { id: 'c6-ch7-l2', title: 'Types of Fractions', type: 'theory' },
                    { id: 'c6-ch7-l3', title: 'Equivalent Fractions', type: 'theory' },
                    { id: 'c6-ch7-l4', title: 'Simplest Form', type: 'theory' },
                    { id: 'c6-ch7-l5', title: 'Like Fractions', type: 'theory' },
                    { id: 'c6-ch7-l6', title: 'Comparing Fractions', type: 'theory' },
                    { id: 'c6-ch7-l7', title: 'Addition and Subtraction', type: 'theory' },
                    { id: 'c6-ch7-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'fraction-lab'
            },
            {
                id: 'c6-ch8',
                number: 8,
                title: 'Decimals',
                description: 'Understanding decimal numbers',
                icon: '🔵',
                lessons: [
                    { id: 'c6-ch8-l1', title: 'Introduction to Decimals', type: 'theory' },
                    { id: 'c6-ch8-l2', title: 'Tenths and Hundredths', type: 'theory' },
                    { id: 'c6-ch8-l3', title: 'Comparing Decimals', type: 'theory' },
                    { id: 'c6-ch8-l4', title: 'Using Decimals', type: 'theory' },
                    { id: 'c6-ch8-l5', title: 'Addition of Decimals', type: 'theory' },
                    { id: 'c6-ch8-l6', title: 'Subtraction of Decimals', type: 'theory' },
                    { id: 'c6-ch8-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'decimal-lab'
            },
            {
                id: 'c6-ch9',
                number: 9,
                title: 'Data Handling',
                description: 'Learn to organize and represent data',
                icon: '📊',
                lessons: [
                    { id: 'c6-ch9-l1', title: 'Introduction to Data', type: 'theory' },
                    { id: 'c6-ch9-l2', title: 'Recording Data', type: 'theory' },
                    { id: 'c6-ch9-l3', title: 'Organising Data', type: 'theory' },
                    { id: 'c6-ch9-l4', title: 'Pictograph', type: 'interactive' },
                    { id: 'c6-ch9-l5', title: 'Bar Graph', type: 'interactive' },
                    { id: 'c6-ch9-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'data-lab'
            },
            {
                id: 'c6-ch10',
                number: 10,
                title: 'Mensuration',
                description: 'Perimeter and area of shapes',
                icon: '📏',
                lessons: [
                    { id: 'c6-ch10-l1', title: 'Introduction to Mensuration', type: 'theory' },
                    { id: 'c6-ch10-l2', title: 'Perimeter', type: 'theory' },
                    { id: 'c6-ch10-l3', title: 'Area', type: 'theory' },
                    { id: 'c6-ch10-l4', title: 'Area of Rectangle', type: 'theory' },
                    { id: 'c6-ch10-l5', title: 'Area of Square', type: 'theory' },
                    { id: 'c6-ch10-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'mensuration-lab'
            },
            {
                id: 'c6-ch11',
                number: 11,
                title: 'Algebra',
                description: 'Introduction to algebraic expressions',
                icon: '✖️',
                lessons: [
                    { id: 'c6-ch11-l1', title: 'Introduction to Algebra', type: 'theory' },
                    { id: 'c6-ch11-l2', title: 'Matchstick Patterns', type: 'theory' },
                    { id: 'c6-ch11-l3', title: 'Variables', type: 'theory' },
                    { id: 'c6-ch11-l4', title: 'Use of Variables', type: 'theory' },
                    { id: 'c6-ch11-l5', title: 'Expressions', type: 'theory' },
                    { id: 'c6-ch11-l6', title: 'Practical Applications', type: 'theory' },
                    { id: 'c6-ch11-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'algebra-lab'
            },
            {
                id: 'c6-ch12',
                number: 12,
                title: 'Ratio and Proportion',
                description: 'Understanding ratios and proportions',
                icon: '⚖️',
                lessons: [
                    { id: 'c6-ch12-l1', title: 'Introduction to Ratio', type: 'theory' },
                    { id: 'c6-ch12-l2', title: 'Proportion', type: 'theory' },
                    { id: 'c6-ch12-l3', title: 'Unitary Method', type: 'theory' },
                    { id: 'c6-ch12-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'ratio-lab'
            },
            {
                id: 'c6-ch13',
                number: 13,
                title: 'Symmetry',
                description: 'Explore symmetry in shapes',
                icon: '🦋',
                lessons: [
                    { id: 'c6-ch13-l1', title: 'Introduction to Symmetry', type: 'theory' },
                    { id: 'c6-ch13-l2', title: 'Lines of Symmetry', type: 'interactive' },
                    { id: 'c6-ch13-l3', title: 'Reflection', type: 'theory' },
                    { id: 'c6-ch13-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'symmetry-lab'
            },
            {
                id: 'c6-ch14',
                number: 14,
                title: 'Practical Geometry',
                description: 'Geometric constructions',
                icon: '📐',
                lessons: [
                    { id: 'c6-ch14-l1', title: 'Introduction to Construction', type: 'theory' },
                    { id: 'c6-ch14-l2', title: 'The Circle', type: 'interactive' },
                    { id: 'c6-ch14-l3', title: 'Line Segments', type: 'interactive' },
                    { id: 'c6-ch14-l4', title: 'Angles', type: 'interactive' },
                    { id: 'c6-ch14-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'construction-lab'
            }
        ]
    },
    class7: {
        class: 7,
        name: 'Class 7',
        chapters: [
            {
                id: 'c7-ch1',
                number: 1,
                title: 'Integers',
                description: 'Deep dive into integers and operations',
                icon: '🔢',
                lessons: [
                    { id: 'c7-ch1-l1', title: 'Recall of Integers', type: 'theory' },
                    { id: 'c7-ch1-l2', title: 'Properties of Addition', type: 'theory' },
                    { id: 'c7-ch1-l3', title: 'Properties of Subtraction', type: 'theory' },
                    { id: 'c7-ch1-l4', title: 'Multiplication of Integers', type: 'theory' },
                    { id: 'c7-ch1-l5', title: 'Division of Integers', type: 'theory' },
                    { id: 'c7-ch1-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'integer-lab'
            },
            {
                id: 'c7-ch2',
                number: 2,
                title: 'Fractions and Decimals',
                description: 'Advanced fractions and decimals',
                icon: '🔵',
                lessons: [
                    { id: 'c7-ch2-l1', title: 'Fractions Review', type: 'theory' },
                    { id: 'c7-ch2-l2', title: 'Multiplication of Fractions', type: 'theory' },
                    { id: 'c7-ch2-l3', title: 'Division of Fractions', type: 'theory' },
                    { id: 'c7-ch2-l4', title: 'Decimals Review', type: 'theory' },
                    { id: 'c7-ch2-l5', title: 'Operations with Decimals', type: 'theory' },
                    { id: 'c7-ch2-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'fraction-lab'
            },
            {
                id: 'c7-ch3',
                number: 3,
                title: 'Data Handling',
                description: 'Advanced data representation',
                icon: '📊',
                lessons: [
                    { id: 'c7-ch3-l1', title: 'Collecting Data', type: 'theory' },
                    { id: 'c7-ch3-l2', title: 'Organising Data', type: 'theory' },
                    { id: 'c7-ch3-l3', title: 'Arithmetic Mean', type: 'theory' },
                    { id: 'c7-ch3-l4', title: 'Mode', type: 'theory' },
                    { id: 'c7-ch3-l5', title: 'Median', type: 'theory' },
                    { id: 'c7-ch3-l6', title: 'Bar Graphs', type: 'interactive' },
                    { id: 'c7-ch3-l7', title: 'Chance and Probability', type: 'theory' },
                    { id: 'c7-ch3-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'data-lab'
            },
            {
                id: 'c7-ch4',
                number: 4,
                title: 'Simple Equations',
                description: 'Introduction to equations',
                icon: '⚖️',
                lessons: [
                    { id: 'c7-ch4-l1', title: 'Setting Up Equations', type: 'theory' },
                    { id: 'c7-ch4-l2', title: 'Solving Equations', type: 'theory' },
                    { id: 'c7-ch4-l3', title: 'Applications', type: 'theory' },
                    { id: 'c7-ch4-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'equation-lab'
            },
            {
                id: 'c7-ch5',
                number: 5,
                title: 'Lines and Angles',
                description: 'Geometry of lines and angles',
                icon: '📐',
                lessons: [
                    { id: 'c7-ch5-l1', title: 'Related Angles', type: 'theory' },
                    { id: 'c7-ch5-l2', title: 'Pairs of Lines', type: 'theory' },
                    { id: 'c7-ch5-l3', title: 'Parallel Lines', type: 'theory' },
                    { id: 'c7-ch5-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'geometry-lab'
            },
            {
                id: 'c7-ch6',
                number: 6,
                title: 'Triangle and Its Properties',
                description: 'Comprehensive study of triangles',
                icon: '🔺',
                lessons: [
                    { id: 'c7-ch6-l1', title: 'Medians of a Triangle', type: 'theory' },
                    { id: 'c7-ch6-l2', title: 'Altitudes of a Triangle', type: 'theory' },
                    { id: 'c7-ch6-l3', title: 'Exterior Angle', type: 'theory' },
                    { id: 'c7-ch6-l4', title: 'Angle Sum Property', type: 'theory' },
                    { id: 'c7-ch6-l5', title: 'Special Triangles', type: 'theory' },
                    { id: 'c7-ch6-l6', title: 'Pythagoras Property', type: 'theory' },
                    { id: 'c7-ch6-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'triangle-lab'
            },
            {
                id: 'c7-ch7',
                number: 7,
                title: 'Congruence of Triangles',
                description: 'Understanding congruent triangles',
                icon: '🔺',
                lessons: [
                    { id: 'c7-ch7-l1', title: 'Congruence of Plane Figures', type: 'theory' },
                    { id: 'c7-ch7-l2', title: 'Congruence of Triangles', type: 'theory' },
                    { id: 'c7-ch7-l3', title: 'Criteria for Congruence', type: 'theory' },
                    { id: 'c7-ch7-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'triangle-lab'
            },
            {
                id: 'c7-ch8',
                number: 8,
                title: 'Comparing Quantities',
                description: 'Ratios, percentages, and interest',
                icon: '📊',
                lessons: [
                    { id: 'c7-ch8-l1', title: 'Equivalent Ratios', type: 'theory' },
                    { id: 'c7-ch8-l2', title: 'Percentage', type: 'theory' },
                    { id: 'c7-ch8-l3', title: 'Conversions', type: 'theory' },
                    { id: 'c7-ch8-l4', title: 'Simple Interest', type: 'theory' },
                    { id: 'c7-ch8-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'percentage-lab'
            },
            {
                id: 'c7-ch9',
                number: 9,
                title: 'Rational Numbers',
                description: 'Introduction to rational numbers',
                icon: '🔢',
                lessons: [
                    { id: 'c7-ch9-l1', title: 'Need for Rational Numbers', type: 'theory' },
                    { id: 'c7-ch9-l2', title: 'Positive and Negative', type: 'theory' },
                    { id: 'c7-ch9-l3', title: 'Rational Numbers on Number Line', type: 'interactive' },
                    { id: 'c7-ch9-l4', title: 'Comparison', type: 'theory' },
                    { id: 'c7-ch9-l5', title: 'Operations', type: 'theory' },
                    { id: 'c7-ch9-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'rational-lab'
            },
            {
                id: 'c7-ch10',
                number: 10,
                title: 'Practical Geometry',
                description: 'Advanced geometric constructions',
                icon: '📐',
                lessons: [
                    { id: 'c7-ch10-l1', title: 'Construction of Lines', type: 'interactive' },
                    { id: 'c7-ch10-l2', title: 'Construction of Triangles', type: 'interactive' },
                    { id: 'c7-ch10-l3', title: 'Construction Criteria', type: 'theory' },
                    { id: 'c7-ch10-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'construction-lab'
            },
            {
                id: 'c7-ch11',
                number: 11,
                title: 'Perimeter and Area',
                description: 'Advanced mensuration',
                icon: '📏',
                lessons: [
                    { id: 'c7-ch11-l1', title: 'Squares and Rectangles', type: 'theory' },
                    { id: 'c7-ch11-l2', title: 'Triangles', type: 'theory' },
                    { id: 'c7-ch11-l3', title: 'Parallelograms', type: 'theory' },
                    { id: 'c7-ch11-l4', title: 'Circles', type: 'theory' },
                    { id: 'c7-ch11-l5', title: 'Pathways', type: 'theory' },
                    { id: 'c7-ch11-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'mensuration-lab'
            },
            {
                id: 'c7-ch12',
                number: 12,
                title: 'Algebraic Expressions',
                description: 'Working with algebraic expressions',
                icon: '✖️',
                lessons: [
                    { id: 'c7-ch12-l1', title: 'Expressions Formation', type: 'theory' },
                    { id: 'c7-ch12-l2', title: 'Terms and Coefficients', type: 'theory' },
                    { id: 'c7-ch12-l3', title: 'Like and Unlike Terms', type: 'theory' },
                    { id: 'c7-ch12-l4', title: 'Addition and Subtraction', type: 'theory' },
                    { id: 'c7-ch12-l5', title: 'Finding Value', type: 'theory' },
                    { id: 'c7-ch12-l6', title: 'Formulas and Rules', type: 'theory' },
                    { id: 'c7-ch12-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'algebra-lab'
            },
            {
                id: 'c7-ch13',
                number: 13,
                title: 'Exponents and Powers',
                description: 'Understanding exponents',
                icon: '🔢',
                lessons: [
                    { id: 'c7-ch13-l1', title: 'Introduction to Exponents', type: 'theory' },
                    { id: 'c7-ch13-l2', title: 'Laws of Exponents', type: 'theory' },
                    { id: 'c7-ch13-l3', title: 'Applications', type: 'theory' },
                    { id: 'c7-ch13-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'exponent-lab'
            },
            {
                id: 'c7-ch14',
                number: 14,
                title: 'Symmetry',
                description: 'Advanced symmetry concepts',
                icon: '🦋',
                lessons: [
                    { id: 'c7-ch14-l1', title: 'Lines of Symmetry', type: 'interactive' },
                    { id: 'c7-ch14-l2', title: 'Rotational Symmetry', type: 'interactive' },
                    { id: 'c7-ch14-l3', title: 'Line and Rotational Symmetry', type: 'theory' },
                    { id: 'c7-ch14-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: 'symmetry-lab'
            },
            {
                id: 'c7-ch15',
                number: 15,
                title: 'Visualising Solid Shapes',
                description: '3D geometry visualization',
                icon: '🔷',
                lessons: [
                    { id: 'c7-ch15-l1', title: 'Introduction to 3D', type: 'theory' },
                    { id: 'c7-ch15-l2', title: 'Faces, Edges, Vertices', type: 'theory' },
                    { id: 'c7-ch15-l3', title: 'Nets of Solids', type: 'interactive' },
                    { id: 'c7-ch15-l4', title: 'Drawing Solids', type: 'theory' },
                    { id: 'c7-ch15-l5', title: 'Viewing Different Sections', type: 'theory' },
                    { id: 'c7-ch15-quiz', title: 'Chapter Quiz', type: 'quiz' }
                ],
                lab: '3d-lab'
            }
        ]
    }
};

// Continue with Class 8, 9, 10 in next file due to size
