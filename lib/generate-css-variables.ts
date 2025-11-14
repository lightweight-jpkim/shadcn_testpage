import fs from 'fs';
import path from 'path';
import rawTokens from '../tokens.json';

const tokens = rawTokens.test;

// Shadow 토큰을 CSS 값으로 변환
function shadowToCss(shadow: any): string {
  if (Array.isArray(shadow)) {
    return shadow.map(s => `${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${s.color}`).join(', ');
  }
  return `${shadow.x}px ${shadow.y}px ${shadow.blur}px ${shadow.spread}px ${shadow.color}`;
}

// CSS 변수 생성
function generateCssVariables(): string {
  let css = '/* Generated Design Tokens from Figma */\n:root {\n';

  // Colors
  if (tokens.jptestcolor) {
    css += `  --jp-test-color: ${tokens.jptestcolor.value};\n`;
  }

  // Shadows
  if (tokens.shadow) {
    css += '\n  /* Box Shadows */\n';
    Object.entries(tokens.shadow).forEach(([key, value]: [string, any]) => {
      css += `  --shadow-${key}: ${shadowToCss(value.value)};\n`;
    });
  }

  // Inset Shadows
  if (tokens['inset-shadow']) {
    css += '\n  /* Inset Shadows */\n';
    Object.entries(tokens['inset-shadow']).forEach(([key, value]: [string, any]) => {
      css += `  --inset-shadow-${key}: inset ${shadowToCss(value.value)};\n`;
    });
  }

  // Drop Shadows
  if (tokens['drop-shadow']) {
    css += '\n  /* Drop Shadows */\n';
    Object.entries(tokens['drop-shadow']).forEach(([key, value]: [string, any]) => {
      css += `  --drop-shadow-${key}: drop-shadow(${value.value.x}px ${value.value.y}px ${value.value.blur}px ${value.value.color});\n`;
    });
  }

  // Focus Shadows
  if (tokens.focus) {
    css += '\n  /* Focus Shadows */\n';
    Object.entries(tokens.focus).forEach(([key, value]: [string, any]) => {
      if (value.value && typeof value.value === 'object' && !Array.isArray(value.value)) {
        css += `  --focus-${key}: ${shadowToCss(value.value)};\n`;
      }
    });
  }

  // Font Weights
  if (tokens.fontWeights) {
    css += '\n  /* Font Weights */\n';
    Object.entries(tokens.fontWeights).forEach(([key, value]: [string, any]) => {
      css += `  --font-weight-${key}: ${value.value};\n`;
    });
  }

  // Font Sizes
  if (tokens.fontSize) {
    css += '\n  /* Font Sizes */\n';
    Object.entries(tokens.fontSize).forEach(([key, value]: [string, any]) => {
      css += `  --font-size-${key}: ${value.value}px;\n`;
    });
  }

  // Line Heights
  if (tokens.lineHeights) {
    css += '\n  /* Line Heights */\n';
    Object.entries(tokens.lineHeights).forEach(([key, value]: [string, any]) => {
      css += `  --line-height-${key}: ${value.value};\n`;
    });
  }

  // Letter Spacing
  if (tokens.letterSpacing) {
    css += '\n  /* Letter Spacing */\n';
    Object.entries(tokens.letterSpacing).forEach(([key, value]: [string, any]) => {
      css += `  --letter-spacing-${key}: ${value.value};\n`;
    });
  }

  css += '}\n\n';

  // Typography Classes for Text Styles
  css += '/* Typography Classes */\n';
  const textSizes = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl'];

  textSizes.forEach(size => {
    if (tokens[size]) {
      const sizeTokens = tokens[size];
      Object.entries(sizeTokens).forEach(([variant, value]: [string, any]) => {
        const className = `.${size}-${variant.replace(/\s+/g, '-')}`;
        if (value.value) {
          css += `${className} {\n`;
          if (value.value.fontSize) css += `  font-size: ${value.value.fontSize};\n`;
          if (value.value.fontWeight) css += `  font-weight: ${value.value.fontWeight};\n`;
          if (value.value.lineHeight) css += `  line-height: ${value.value.lineHeight};\n`;
          if (value.value.letterSpacing) css += `  letter-spacing: ${value.value.letterSpacing};\n`;
          if (value.value.textCase) css += `  text-transform: ${value.value.textCase};\n`;
          if (value.value.textDecoration) css += `  text-decoration: ${value.value.textDecoration};\n`;
          css += '}\n';
        }
      });
    }
  });

  return css;
}

// 실행
if (require.main === module) {
  const cssContent = generateCssVariables();
  const outputPath = path.join(process.cwd(), 'app', 'design-tokens.css');
  fs.writeFileSync(outputPath, cssContent);
  console.log(`✅ CSS variables generated at: ${outputPath}`);
}