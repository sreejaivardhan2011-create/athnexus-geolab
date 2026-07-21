// GeoLab Geometry Lab
// Interactive geometry drawing and exploration

import { renderContent } from '../ui.js';
import Storage from '../storage.js';

export function renderLab(labId) {
    const labContent = getLabContent(labId);
    
    const html = `
        <div class="lab-page animate-fadeIn">
            <button class="btn btn-secondary mb-4" onclick="window.location.hash = '#labs'">
                ← Back to Labs
            </button>
            
            <div class="lab-header card mb-4">
                <h1 class="mb-2">${labContent.title}</h1>
                <p class="text-secondary">${labContent.description}</p>
            </div>

            <div class="lab-workspace">
                <div class="lab-canvas-container card mb-4">
                    <canvas id="lab-canvas" width="600" height="400"></canvas>
                </div>
                
                <div class="lab-controls card mb-4">
                    <h3>Tools</h3>
                    <div class="lab-tools flex gap-2 flex-wrap">
                        <button class="btn btn-sm btn-primary lab-tool active" data-tool="select">Select</button>
                        <button class="btn btn-sm btn-secondary lab-tool" data-tool="point">Point</button>
                        <button class="btn btn-sm btn-secondary lab-tool" data-tool="line">Line</button>
                        <button class="btn btn-sm btn-secondary lab-tool" data-tool="circle">Circle</button>
                        <button class="btn btn-sm btn-secondary lab-tool" data-tool="triangle">Triangle</button>
                        <button class="btn btn-sm btn-secondary lab-tool" data-tool="rectangle">Rectangle</button>
                    </div>
                </div>

                <div class="lab-info card mb-4">
                    <h3>Information</h3>
                    <div id="lab-info-content">
                        <p>Select a tool and start drawing on the canvas.</p>
                    </div>
                </div>

                <div class="lab-actions">
                    <button class="btn btn-secondary" onclick="clearCanvas()">Clear Canvas</button>
                    <button class="btn btn-primary" onclick="saveDrawing()">Save Drawing</button>
                </div>
            </div>
        </div>
    `;

    renderContent(html);
    initLabCanvas(labId);
}

function getLabContent(labId) {
    const labs = {
        'geometry-lab': {
            title: 'Geometry Lab',
            description: 'Create and explore geometric shapes interactively'
        },
        'coordinate-lab': {
            title: 'Coordinate Lab',
            description: 'Plot points and explore the coordinate plane'
        },
        'triangle-lab': {
            title: 'Triangle Lab',
            description: 'Explore triangle properties and constructions'
        },
        'circle-lab': {
            title: 'Circle Lab',
            description: 'Explore circle properties and theorems'
        },
        'number-lab': {
            title: 'Number Lab',
            description: 'Explore number systems and properties'
        },
        'fraction-lab': {
            title: 'Fraction Visualizer',
            description: 'Visualize and compare fractions'
        },
        'integer-lab': {
            title: 'Integer Number Line',
            description: 'Explore integers on a number line'
        },
        'data-lab': {
            title: 'Statistics Visualizer',
            description: 'Create and analyze data visualizations'
        }
    };

    return labs[labId] || { title: 'Lab', description: 'Interactive learning experience' };
}

let canvas, ctx;
let currentTool = 'select';
let shapes = [];
let isDrawing = false;
let startX, startY;

function initLabCanvas(labId) {
    canvas = document.getElementById('lab-canvas');
    if (!canvas) return;

    ctx = canvas.getContext('2d');
    
    // Set canvas size
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize tool buttons
    document.querySelectorAll('.lab-tool').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.lab-tool').forEach(b => {
                b.classList.remove('active', 'btn-primary');
                b.classList.add('btn-secondary');
            });
            btn.classList.add('active', 'btn-primary');
            btn.classList.remove('btn-secondary');
            currentTool = btn.dataset.tool;
        });
    });

    // Canvas events
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd);

    // Draw grid
    drawGrid();
}

function resizeCanvas() {
    if (!canvas) return;
    const container = canvas.parentElement;
    canvas.width = container.clientWidth;
    canvas.height = 400;
    drawGrid();
    redrawShapes();
}

function cleanupLab() {
    // Remove event listeners to prevent memory leaks
    if (canvas) {
        canvas.removeEventListener('mousedown', handleMouseDown);
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseup', handleMouseUp);
        canvas.removeEventListener('touchstart', handleTouchStart);
        canvas.removeEventListener('touchmove', handleTouchMove);
        canvas.removeEventListener('touchend', handleTouchEnd);
    }
    window.removeEventListener('resize', resizeCanvas);
    
    // Clear shapes array
    shapes = [];
    
    // Clear canvas
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

function drawGrid() {
    if (!ctx) return;
    
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 0.5;
    
    const gridSize = 20;
    
    for (let x = 0; x <= canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    
    for (let y = 0; y <= canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function handleMouseDown(e) {
    const rect = canvas.getBoundingClientRect();
    startX = e.clientX - rect.left;
    startY = e.clientY - rect.top;
    isDrawing = true;

    if (currentTool === 'point') {
        drawPoint(startX, startY);
        shapes.push({ type: 'point', x: startX, y: startY });
    }
}

function handleMouseMove(e) {
    if (!isDrawing) return;
    
    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    if (currentTool === 'line' || currentTool === 'rectangle' || currentTool === 'circle') {
        redrawShapes();
        drawPreview(currentX, currentY);
    }
}

function handleMouseUp(e) {
    if (!isDrawing) return;
    isDrawing = false;

    const rect = canvas.getBoundingClientRect();
    const endX = e.clientX - rect.left;
    const endY = e.clientY - rect.top;

    if (currentTool === 'line') {
        shapes.push({ type: 'line', x1: startX, y1: startY, x2: endX, y2: endY });
    } else if (currentTool === 'rectangle') {
        shapes.push({ type: 'rectangle', x: startX, y: startY, width: endX - startX, height: endY - startY });
    } else if (currentTool === 'circle') {
        const radius = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
        shapes.push({ type: 'circle', x: startX, y: startY, radius: radius });
    } else if (currentTool === 'triangle') {
        shapes.push({ type: 'triangle', x1: startX, y1: startY, x2: endX, y2: endY, x3: startX - (endX - startX), y3: endY });
    }

    redrawShapes();
    updateLabInfo();
}

function handleTouchStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousedown', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

function handleTouchMove(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

function handleTouchEnd(e) {
    e.preventDefault();
    const mouseEvent = new MouseEvent('mouseup', {});
    canvas.dispatchEvent(mouseEvent);
}

function drawPoint(x, y) {
    ctx.fillStyle = '#4F46E5';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
}

function drawPreview(currentX, currentY) {
    ctx.strokeStyle = '#4F46E5';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    if (currentTool === 'line') {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(currentX, currentY);
        ctx.stroke();
    } else if (currentTool === 'rectangle') {
        ctx.strokeRect(startX, startY, currentX - startX, currentY - startY);
    } else if (currentTool === 'circle') {
        const radius = Math.sqrt(Math.pow(currentX - startX, 2) + Math.pow(currentY - startY, 2));
        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.setLineDash([]);
}

function redrawShapes() {
    drawGrid();
    
    shapes.forEach(shape => {
        ctx.strokeStyle = '#4F46E5';
        ctx.fillStyle = 'rgba(79, 70, 229, 0.2)';
        ctx.lineWidth = 2;

        switch (shape.type) {
            case 'point':
                drawPoint(shape.x, shape.y);
                break;
            case 'line':
                ctx.beginPath();
                ctx.moveTo(shape.x1, shape.y1);
                ctx.lineTo(shape.x2, shape.y2);
                ctx.stroke();
                break;
            case 'rectangle':
                ctx.fillRect(shape.x, shape.y, shape.width, shape.height);
                ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
                break;
            case 'circle':
                ctx.beginPath();
                ctx.arc(shape.x, shape.y, shape.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                break;
            case 'triangle':
                ctx.beginPath();
                ctx.moveTo(shape.x1, shape.y1);
                ctx.lineTo(shape.x2, shape.y2);
                ctx.lineTo(shape.x3, shape.y3);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                break;
        }
    });
}

function updateLabInfo() {
    const info = document.getElementById('lab-info-content');
    if (!info) return;

    let html = `<p><strong>Shapes drawn:</strong> ${shapes.length}</p>`;
    
    if (shapes.length > 0) {
        html += '<ul>';
        shapes.forEach((shape, i) => {
            html += `<li>${shape.type} #${i + 1}</li>`;
        });
        html += '</ul>';
    }

    info.innerHTML = html;
}

function clearCanvas() {
    shapes = [];
    redrawShapes();
    updateLabInfo();
}

function saveDrawing() {
    if (shapes.length === 0) {
        alert('Draw something first!');
        return;
    }

    // Update achievements
    const achievements = Storage.getAchievements();
    achievements.totalLabs++;
    Storage.setAchievements(achievements);

    alert('Drawing saved! (In a full implementation, this would save to storage)');
}

window.clearCanvas = clearCanvas;
window.saveDrawing = saveDrawing;
