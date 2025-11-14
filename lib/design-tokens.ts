// Design Tokens from Figma Tokens Studio
import rawTokens from '../tokens.json';

// Token 타입 정의
export interface DesignToken {
  value: any;
  type: string;
}

export interface TokenGroup {
  [key: string]: DesignToken | TokenGroup;
}

// 토큰 export
export const tokens = rawTokens.test as TokenGroup;

// Shadow 토큰을 CSS 값으로 변환
export function shadowToCss(shadow: any): string {
  if (Array.isArray(shadow)) {
    return shadow.map(s => `${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${s.color}`).join(', ');
  }
  return `${shadow.x}px ${shadow.y}px ${shadow.blur}px ${shadow.spread}px ${shadow.color}`;
}

// 토큰을 CSS 변수로 변환
export function tokensToCssVariables(): Record<string, string> {
  const cssVars: Record<string, string> = {};

  // Colors
  if (tokens.jptestcolor) {
    cssVars['--jp-test-color'] = (tokens.jptestcolor as DesignToken).value;
  }

  // Shadows
  const shadows = tokens.shadow as TokenGroup;
  if (shadows) {
    Object.entries(shadows).forEach(([key, value]) => {
      const shadow = value as DesignToken;
      cssVars[`--shadow-${key}`] = shadowToCss(shadow.value);
    });
  }

  // Inset Shadows
  const insetShadows = tokens['inset-shadow'] as TokenGroup;
  if (insetShadows) {
    Object.entries(insetShadows).forEach(([key, value]) => {
      const shadow = value as DesignToken;
      cssVars[`--inset-shadow-${key}`] = `inset ${shadowToCss(shadow.value)}`;
    });
  }

  // Drop Shadows
  const dropShadows = tokens['drop-shadow'] as TokenGroup;
  if (dropShadows) {
    Object.entries(dropShadows).forEach(([key, value]) => {
      const shadow = value as DesignToken;
      cssVars[`--drop-shadow-${key}`] = `drop-shadow(${shadow.value.x}px ${shadow.value.y}px ${shadow.value.blur}px ${shadow.value.color})`;
    });
  }

  // Font Weights
  const fontWeights = tokens.fontWeights as TokenGroup;
  if (fontWeights) {
    Object.entries(fontWeights).forEach(([key, value]) => {
      const weight = value as DesignToken;
      cssVars[`--font-weight-${key}`] = weight.value;
    });
  }

  // Font Sizes
  const fontSizes = tokens.fontSize as TokenGroup;
  if (fontSizes) {
    Object.entries(fontSizes).forEach(([key, value]) => {
      const size = value as DesignToken;
      cssVars[`--font-size-${key}`] = `${size.value}px`;
    });
  }

  // Line Heights
  const lineHeights = tokens.lineHeights as TokenGroup;
  if (lineHeights) {
    Object.entries(lineHeights).forEach(([key, value]) => {
      const height = value as DesignToken;
      cssVars[`--line-height-${key}`] = height.value;
    });
  }

  return cssVars;
}

// Tailwind config용 토큰 변환
export function tokensForTailwind() {
  return {
    colors: {
      'jp-test': (tokens.jptestcolor as DesignToken)?.value || '#572c2c',
    },
    boxShadow: Object.entries(tokens.shadow as TokenGroup).reduce((acc, [key, value]) => {
      const shadow = value as DesignToken;
      acc[key] = shadowToCss(shadow.value);
      return acc;
    }, {} as Record<string, string>),
    fontWeight: Object.entries(tokens.fontWeights as TokenGroup).reduce((acc, [key, value]) => {
      const weight = value as DesignToken;
      acc[key.replace('geist-', '')] = weight.value;
      return acc;
    }, {} as Record<string, string>),
    fontSize: Object.entries(tokens.fontSize as TokenGroup).reduce((acc, [key, value]) => {
      const size = value as DesignToken;
      acc[key] = [`${size.value}px`, { lineHeight: '100%' }];
      return acc;
    }, {} as Record<string, any>),
  };
}