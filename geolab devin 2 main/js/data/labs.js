// GeoLab Labs Data
// Interactive virtual labs configuration

export const LABS = [
    {
        id: 'geometry-lab',
        name: 'Geometry Lab',
        description: 'Create and explore geometric shapes',
        icon: '📐',
        category: 'Geometry',
        features: ['Draw lines', 'Create angles', 'Build polygons', 'Measure distances'],
        class: [6, 7, 8, 9, 10]
    },
    {
        id: 'coordinate-lab',
        name: 'Coordinate Lab',
        description: 'Plot points and explore the coordinate plane',
        icon: '📈',
        category: 'Coordinate Geometry',
        features: ['Plot points', 'Draw lines', 'Find distance', 'Calculate midpoint'],
        class: [9, 10]
    },
    {
        id: 'triangle-lab',
        name: 'Triangle Lab',
        description: 'Explore triangle properties and constructions',
        icon: '🔺',
        category: 'Geometry',
        features: ['Construct triangles', 'Measure angles', 'Check congruence', 'Pythagoras theorem'],
        class: [7, 8, 9, 10]
    },
    {
        id: 'circle-lab',
        name: 'Circle Lab',
        description: 'Explore circle properties and theorems',
        icon: '⭕',
        category: 'Geometry',
        features: ['Draw circles', 'Measure radius', 'Explore tangents', 'Calculate area'],
        class: [6, 7, 9, 10]
    },
    {
        id: 'quadrilateral-lab',
        name: 'Quadrilateral Lab',
        description: 'Study quadrilaterals and their properties',
        icon: '🔷',
        category: 'Geometry',
        features: ['Create quadrilaterals', 'Measure angles', 'Explore properties', 'Classify shapes'],
        class: [8, 9]
    },
    {
        id: 'graph-lab',
        name: 'Graph Plotter',
        description: 'Plot functions and analyze graphs',
        icon: '📈',
        category: 'Algebra',
        features: ['Plot linear equations', 'Draw curves', 'Find intercepts', 'Analyze slopes'],
        class: [8, 9, 10]
    },
    {
        id: 'probability-lab',
        name: 'Probability Simulator',
        description: 'Simulate probability experiments',
        icon: '🎲',
        category: 'Probability',
        features: ['Coin toss', 'Dice roll', 'Card draw', 'Custom experiments'],
        class: [9, 10]
    },
    {
        id: 'data-lab',
        name: 'Statistics Visualizer',
        description: 'Create and analyze data visualizations',
        icon: '📊',
        category: 'Statistics',
        features: ['Bar graphs', 'Pie charts', 'Histograms', 'Line graphs'],
        class: [6, 7, 8, 9, 10]
    },
    {
        id: 'fraction-lab',
        name: 'Fraction Visualizer',
        description: 'Visualize and compare fractions',
        icon: '🍰',
        category: 'Number System',
        features: ['Visual fractions', 'Compare fractions', 'Add fractions', 'Simplify fractions'],
        class: [6, 7]
    },
    {
        id: 'integer-lab',
        name: 'Integer Number Line',
        description: 'Explore integers on a number line',
        icon: '🔢',
        category: 'Number System',
        features: ['Number line', 'Add integers', 'Subtract integers', 'Compare integers'],
        class: [6, 7]
    },
    {
        id: 'mensuration-lab',
        name: 'Mensuration Builder',
        description: 'Build and measure 2D and 3D shapes',
        icon: '📏',
        category: 'Mensuration',
        features: ['2D shapes', '3D solids', 'Calculate area', 'Calculate volume'],
        class: [6, 7, 8, 9, 10]
    },
    {
        id: 'area-lab',
        name: 'Area Explorer',
        description: 'Explore area formulas with visual aids',
        icon: '📐',
        category: 'Mensuration',
        features: ['Rectangle area', 'Triangle area', 'Circle area', 'Polygon area'],
        class: [6, 7]
    },
    {
        id: 'volume-lab',
        name: 'Volume Explorer',
        description: 'Explore volume of 3D shapes',
        icon: '🔷',
        category: 'Mensuration',
        features: ['Cube volume', 'Cuboid volume', 'Cylinder volume', 'Sphere volume'],
        class: [8, 9, 10]
    },
    {
        id: 'trigonometry-lab',
        name: 'Trigonometry Visualizer',
        description: 'Visualize trigonometric ratios',
        icon: '📐',
        category: 'Trigonometry',
        features: ['Unit circle', 'Sin/Cos waves', 'Right triangle', 'Calculate ratios'],
        class: [10]
    },
    {
        id: 'algebra-lab',
        name: 'Algebra Manipulator',
        description: 'Visualize algebraic expressions',
        icon: '✖️',
        category: 'Algebra',
        features: ['Expression builder', 'Equation solver', 'Factorization', 'Identities'],
        class: [6, 7, 8, 9, 10]
    },
    {
        id: 'construction-lab',
        name: 'Compass Simulator',
        description: 'Geometric constructions with compass and ruler',
        icon: '📐',
        category: 'Geometry',
        features: ['Compass tool', 'Ruler tool', 'Protractor', 'Angle bisector'],
        class: [6, 7]
    },
    {
        id: 'protractor',
        name: 'Protractor',
        description: 'Measure and draw angles',
        icon: '📐',
        category: 'Geometry',
        features: ['Measure angles', 'Draw angles', 'Angle types', 'Angle sum'],
        class: [6, 7]
    },
    {
        id: 'ruler',
        name: 'Ruler',
        description: 'Measure lengths and distances',
        icon: '📏',
        category: 'Geometry',
        features: ['Measure length', 'Draw lines', 'Compare lengths', 'Scale drawings'],
        class: [6, 7]
    },
    {
        id: 'grid',
        name: 'Grid',
        description: 'Interactive grid for drawing and plotting',
        icon: '📊',
        category: 'Geometry',
        features: ['Draw on grid', 'Plot points', 'Measure area', 'Count squares'],
        class: [6, 7]
    },
    {
        id: 'shape-lab',
        name: 'Shape Builder',
        description: 'Build and explore 2D and 3D shapes',
        icon: '🔷',
        category: 'Geometry',
        features: ['2D shapes', '3D shapes', 'Nets', 'Properties'],
        class: [6, 7, 8]
    },
    {
        id: 'symmetry-lab',
        name: 'Symmetry Explorer',
        description: 'Explore line and rotational symmetry',
        icon: '🦋',
        category: 'Geometry',
        features: ['Line symmetry', 'Rotational symmetry', 'Draw symmetrical', 'Identify symmetry'],
        class: [6, 7]
    },
    {
        id: '3d-lab',
        name: '3D Visualizer',
        description: 'Visualize and rotate 3D shapes',
        icon: '🔷',
        category: 'Geometry',
        features: ['Rotate shapes', 'View from angles', 'Count faces', 'Count edges'],
        class: [7, 8]
    },
    {
        id: 'number-lab',
        name: 'Number Lab',
        description: 'Explore number systems and properties',
        icon: '🔢',
        category: 'Number System',
        features: ['Place value', 'Number patterns', 'Prime numbers', 'Factors'],
        class: [6, 9]
    },
    {
        id: 'factors-lab',
        name: 'Factors and Multiples',
        description: 'Explore factors, multiples, and divisibility',
        icon: '🔢',
        category: 'Number System',
        features: ['Find factors', 'Find multiples', 'Divisibility tests', 'HCF/LCM'],
        class: [6]
    },
    {
        id: 'roots-lab',
        name: 'Square and Cube Roots',
        description: 'Visualize and calculate roots',
        icon: '🔢',
        category: 'Number System',
        features: ['Square roots', 'Cube roots', 'Perfect squares', 'Perfect cubes'],
        class: [8]
    },
    {
        id: 'rational-lab',
        name: 'Rational Numbers',
        description: 'Explore rational numbers on number line',
        icon: '🔢',
        category: 'Number System',
        features: ['Number line', 'Compare', 'Operations', 'Simplify'],
        class: [7, 8]
    },
    {
        id: 'equation-lab',
        name: 'Equation Solver',
        description: 'Solve linear and quadratic equations',
        icon: '⚖️',
        category: 'Algebra',
        features: ['Linear equations', 'Quadratic equations', 'Step by step', 'Graph solutions'],
        class: [7, 8, 10]
    },
    {
        id: 'exponent-lab',
        name: 'Exponent Explorer',
        description: 'Explore exponents and powers',
        icon: '🔢',
        category: 'Algebra',
        features: ['Exponent rules', 'Scientific notation', 'Powers', 'Operations'],
        class: [7, 8]
    },
    {
        id: 'ratio-lab',
        name: 'Ratio and Proportion',
        description: 'Explore ratios and proportions',
        icon: '⚖️',
        category: 'Number System',
        features: ['Calculate ratio', 'Solve proportion', 'Unitary method', 'Applications'],
        class: [6, 7, 8]
    },
    {
        id: 'percentage-lab',
        name: 'Percentage Calculator',
        description: 'Calculate percentages and applications',
        icon: '📊',
        category: 'Percentage',
        features: ['Calculate %', 'Profit/Loss', 'Interest', 'Discount'],
        class: [7, 8]
    },
    {
        id: 'sequence-lab',
        name: 'Sequence Explorer',
        description: 'Explore arithmetic and geometric sequences',
        icon: '📈',
        category: 'Algebra',
        features: ['Arithmetic AP', 'nth term', 'Sum of terms', 'Patterns'],
        class: [10]
    },
    {
        id: 'puzzle-lab',
        name: 'Number Puzzles',
        description: 'Solve number puzzles and games',
        icon: '🎮',
        category: 'Number System',
        features: ['Number patterns', 'Magic squares', 'Cryptarithms', 'Sudoku'],
        class: [8]
    },
    {
        id: 'model-lab',
        name: 'Mathematical Modelling',
        description: 'Apply math to real-world problems',
        icon: '📊',
        category: 'Applied Math',
        features: ['Word problems', 'Real applications', 'Model building', 'Optimization'],
        class: [10]
    }
];

export const LAB_CATEGORIES = [
    'Geometry',
    'Coordinate Geometry',
    'Algebra',
    'Probability',
    'Statistics',
    'Number System',
    'Mensuration',
    'Trigonometry',
    'Percentage',
    'Applied Math'
];
