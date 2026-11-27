import React, { useState, useEffect, useRef, useMemo } from 'react';

const WIDTH = 500;
const HEIGHT = 400;

function calculateMandelbrotData(maxIterations) {
  const startTime = performance.now();
  const data = new Uint8ClampedArray(WIDTH * HEIGHT * 4);

  const zoom = 2.5;
  const centerX = -0.745;
  const centerY = 0.113;

  for (let py = 0; py < HEIGHT; py++) {
    for (let px = 0; px < WIDTH; px++) {
      const x0 = centerX + (px - WIDTH / 2) / (0.5 * zoom * WIDTH);
      const y0 = centerY + (py - HEIGHT / 2) / (0.5 * zoom * HEIGHT);

      let x = 0;
      let y = 0;
      let iteration = 0;

      while (x * x + y * y <= 4 && iteration < maxIterations) {
        const xTemp = x * x - y * y + x0;
        y = 2 * x * y + y0;
        x = xTemp;
        iteration++;
      }

      const pixelIndex = (py * WIDTH + px) * 4;

      if (iteration === maxIterations) {
        data[pixelIndex] = 0;
        data[pixelIndex + 1] = 0;
        data[pixelIndex + 2] = 0;
      } else {
        const hue = (iteration * 8) % 255;
        data[pixelIndex] = hue;
        data[pixelIndex + 1] = (hue * 2) % 255;
        data[pixelIndex + 2] = 255 - hue;
      }
      data[pixelIndex + 3] = 255;
    }
  }

  const duration = (performance.now() - startTime).toFixed(1);
  return { data, duration };
}

export function MandelbrotPlayground() {
  const [iterations, setIterations] = useState(1000);

  const [count, setCount] = useState(0);

  const canvasRef = useRef(null);

  const result = useMemo(
    () => calculateMandelbrotData(iterations),
    [iterations],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const imageData = new ImageData(result.data, WIDTH, HEIGHT);
    ctx.putImageData(imageData, 0, 0);
  }, [result]);

  return (
    <div style={styles.container}>
      <h2>🌀 Почини мемоизацию</h2>

      <div style={styles.row}>
        <button onClick={() => setCount((c) => c + 1)} style={styles.button}>
          Кликни меня: {count}
        </button>
        <span style={styles.badge}>Время расчета: {result.duration} мс</span>
      </div>

      <div style={styles.row}>
        <label>
          <strong>Итерации (детализация): </strong>
          <input
            type="number"
            min="10"
            max="10000"
            step="100"
            value={iterations}
            onChange={(e) => setIterations(Number(e.target.value))}
            style={styles.input}
          />
        </label>
      </div>

      <div style={styles.canvasWrapper}>
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          style={styles.canvas}
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '520px',
    margin: '30px auto',
    fontFamily: 'system-ui, sans-serif',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    padding: '12px',
    backgroundColor: '#f3f4f6',
    borderRadius: '8px',
  },
  button: {
    padding: '10px 16px',
    fontSize: '16px',
    cursor: 'pointer',
    borderRadius: '6px',
    border: '1px solid #9ca3af',
    backgroundColor: '#fff',
    fontWeight: 'bold',
  },
  input: {
    padding: '6px 10px',
    fontSize: '16px',
    width: '100px',
    borderRadius: '6px',
    border: '1px solid #9ca3af',
  },
  badge: {
    backgroundColor: '#dc2626',
    color: '#fff',
    padding: '6px 12px',
    borderRadius: '16px',
    fontSize: '14px',
    fontWeight: 'bold',
  },
  canvasWrapper: {
    backgroundColor: '#000',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
  },
  canvas: {
    display: 'block',
  },
};
