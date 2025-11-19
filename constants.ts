import { LevelId, LevelData } from './types';

export const CURRICULUM: Record<LevelId, LevelData> = {
  [LevelId.S1]: {
    id: LevelId.S1,
    title: "The Basics: Invariance",
    hook: "Imagine an arrow floating in space. If you tilt your head (rotate the coordinate system), the arrow itself doesn't change, only the numbers you use to describe it. A vector is a physical object; coordinates are just a perspective.",
    math: String.raw`
      \text{A vector } \mathbf{v} \text{ is invariant:} \\
      \mathbf{v} = v^1 \mathbf{e}_1 + v^2 \mathbf{e}_2 = v'^1 \mathbf{e}'_1 + v'^2 \mathbf{e}'_2 \\
      \text{Transformation rule:} \\
      v'^i = \Lambda^i_j v^j
    `,
    pythonCode: `import numpy as np
import matplotlib.pyplot as plt

# Vector to visualize
v = np.array([2, 1])
theta = np.radians(30) # Rotation angle

# Rotation Matrix
R = np.array([[np.cos(theta), -np.sin(theta)],
              [np.sin(theta),  np.cos(theta)]])

# Transform basis, not the vector!
# This shows how the SAME vector has different components
# in a rotated basis.
plt.arrow(0, 0, v[0], v[1], head_width=0.1, color='red', label='Vector v')
plt.grid(True)
plt.show()`,
    variableInstruction: "Try rotating the grid (Angle slider) to see how the vector components change while the red arrow stays fixed in space.",
  },
  [LevelId.S2]: {
    id: LevelId.S2,
    title: "Rank-2 Tensors: Linear Maps",
    hook: "A Rank-2 tensor is a machine that takes a vector and eats it to spit out another vector. Or, it's a machine that transforms the entire fabric of space—stretching, shearing, and rotating the grid itself.",
    math: String.raw`
      \text{Linear Map } T: V \to V \\
      w^i = T^i_j v^j \\
      \text{Matrix Representation:} \\
      \begin{pmatrix} w^1 \\ w^2 \end{pmatrix} = 
      \begin{pmatrix} T^1_1 & T^1_2 \\ T^2_1 & T^2_2 \end{pmatrix}
      \begin{pmatrix} v^1 \\ v^2 \end{pmatrix}
    `,
    pythonCode: `import matplotlib.pyplot as plt
import numpy as np

# Define the Tensor (Matrix)
# Change these values!
T = np.array([[1.5, 0.5], 
              [0.2, 1.0]])

# Create a grid of points (x1, x2)
x1, x2 = np.meshgrid(np.linspace(-2, 2, 10), np.linspace(-2, 2, 10))
u, v = np.zeros_like(x1), np.zeros_like(x2)

# Apply transformation to every point
for i in range(x1.shape[0]):
    for j in range(x1.shape[1]):
        vec = np.array([x1[i,j], x2[i,j]])
        res = T @ vec
        u[i,j] = res[0] - x1[i,j] # Displacement
        v[i,j] = res[1] - x2[i,j]

plt.quiver(x1, x2, u, v, angles='xy', scale_units='xy', scale=1)
plt.show()`,
    variableInstruction: "Adjust the matrix components. Can you create a 'Shear' transformation where component 1 depends on component 2?",
  },
  [LevelId.S3]: {
    id: LevelId.S3,
    title: "The Metric Tensor",
    hook: "How do you define 'distance'? On a flat paper, it's Pythagoras. But on a sphere or a stretched rubber sheet, the rules change. The Metric Tensor $g_{ij}$ tells you how to calculate distance in any coordinate system.",
    math: String.raw`
      \text{Invariant Interval } ds^2: \\
      ds^2 = g_{ij} dx^i dx^j \\
      ds^2 = g_{11}(dx^1)^2 + 2g_{12}dx^1 dx^2 + g_{22}(dx^2)^2 \\
      \text{Euclidean: } g_{ij} = \delta_{ij} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}
    `,
    pythonCode: `import numpy as np
import matplotlib.pyplot as plt

# Metric Tensor components
g_11 = 2.0
g_22 = 0.5
g_12 = 0.0

# Parametric equation for distance = 1 in this metric
# Solving g_11 (x^1)^2 + 2g_12 x^1 x^2 + g_22 (x^2)^2 = 1 
# We use a contour plot.

x1 = np.linspace(-2, 2, 100)
x2 = np.linspace(-2, 2, 100)
X1, X2 = np.meshgrid(x1, x2)
DS2 = g_11*X1**2 + 2*g_12*X1*X2 + g_22*X2**2

plt.contour(X1, X2, DS2, levels=[1], colors='red')
plt.title("Unit Circle defined by Metric")
plt.grid()
plt.show()`,
    variableInstruction: "Increase g_11. Does the 'unit circle' shrink or expand along the 1st axis? (Hint: High metric cost means you cover less coordinate distance for the same physical distance).",
  },
  [LevelId.S4]: {
    id: LevelId.S4,
    title: "Index Gymnastics",
    hook: "Up or Down? Contravariant indices ($v^i$) are for vectors (arrows). Covariant indices ($v_i$) are for dual vectors (measurement rulers). The Metric Tensor acts as a bridge, lowering or raising indices to convert between them.",
    math: String.raw`
      \text{Lowering an index:} \\
      v_i = g_{ij} v^j \\
      \text{Scalar Product:} \\
      \mathbf{v} \cdot \mathbf{w} = v^i w_i = g_{ij} v^i w^j
    `,
    pythonCode: `# Calculating projections in non-orthogonal basis
import numpy as np

basis_angle = np.radians(60) # Skewed axes
# ... complex basis transformation logic ...
print("Covariant components v_i represent perpendicular projections...")
print("Contravariant components v^i represent parallelogram sides...")
`,
    variableInstruction: "Change the angle between the basis axes. Observe how the covariant (perpendicular) and contravariant (parallel) components diverge.",
  },
  [LevelId.S5]: {
    id: LevelId.S5,
    title: "Connections & Christoffel Symbols",
    hook: "Derivatives are tricky on curved surfaces. To compare a vector here with a vector there, you need to 'transport' one to the other. But which path? The 'Connection' ($\Gamma$) corrects your derivative for the twisting of the coordinate system itself.",
    math: String.raw`
      \text{Covariant Derivative:} \\
      \nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu_{\mu\lambda} V^\lambda \\
      \text{Parallel Transport:} \\
      \frac{d V^\nu}{d \lambda} = - \Gamma^\nu_{\mu\sigma} \frac{dx^\mu}{d\lambda} V^\sigma
    `,
    pythonCode: `# Simulating parallel transport on a sphere
# As we move along latitude, vector rotates
latitude = np.radians(45)
# holonomy angle = 2 * pi * (1 - sin(lat))
`,
    variableInstruction: "Adjust the 'Curvature' strength. Watch how the vector rotates as you drag it along the path.",
  },
  [LevelId.S6]: {
    id: LevelId.S6,
    title: "Riemann Curvature",
    hook: "Gravity is not a force; it's curvature. If you parallel transport a vector around a closed loop and it comes back rotated, your space is curved. The Riemann Tensor measures this rotation.",
    math: String.raw`
      \text{Riemann Curvature Tensor:} \\
      R^\rho_{\sigma\mu\nu} = \partial_\mu \Gamma^\rho_{\nu\sigma} - \partial_\nu \Gamma^\rho_{\mu\sigma} + \Gamma^\rho_{\mu\lambda}\Gamma^\lambda_{\nu\sigma} - \Gamma^\rho_{\nu\lambda}\Gamma^\lambda_{\mu\sigma} \\
      \text{Geodesic Deviation:} \\
      \frac{D^2 \xi^\mu}{d\tau^2} = - R^\mu_{\nu\rho\sigma} T^\nu \xi^\rho T^\sigma
    `,
    pythonCode: `# Visualizing geodesic deviation
# Two particles falling towards a mass (Schwarzschild)
# Their paths converge due to curvature (tidal forces)
`,
    variableInstruction: "Increase the Mass (Curvature). Observe how the paths of parallel particles converge more rapidly.",
  },
};