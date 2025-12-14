const DotGame = () => {
  const rows = 4;
  const cols = 4;
  const spacing = 80; // distance between dots
  const dotRadius = 6;

  const width = (cols - 1) * spacing + 40;
  const height = (rows - 1) * spacing + 40;

  // Generate dot positions
  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push({
        x: 20 + c * spacing,
        y: 20 + r * spacing,
        row: r,
        col: c,
      });
    }
  }

  return (
    <div>
      <h1>Dots and Boxes</h1>

      <svg width={width} height={height}>
        {/* Lines */}
        {dots.map((dot, index) => {
          const lines = [];

          // Horizontal line (right)
          if (dot.col < cols - 1) {
            lines.push(
              <line
                key={`h-${index}`}
                x1={dot.x}
                y1={dot.y}
                x2={dot.x + spacing}
                y2={dot.y}
                stroke="black"
                strokeWidth="2"
              />
            );
          }

          // Vertical line (down)
          if (dot.row < rows - 1) {
            lines.push(
              <line
                key={`v-${index}`}
                x1={dot.x}
                y1={dot.y}
                x2={dot.x}
                y2={dot.y + spacing}
                stroke="black"
                strokeWidth="2"
              />
            );
          }

          return lines;
        })}

        {/* Dots */}
        {dots.map((dot, index) => (
          <circle
            key={index}
            cx={dot.x}
            cy={dot.y}
            r={dotRadius}
            fill="black"
          />
        ))}
      </svg>
    </div>
  );
};

export default DotGame;
