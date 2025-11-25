import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';

export default function Button({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle 
}) {
  const getButtonStyle = () => {
    const styles = [stylesButton.base];
    
    // Variant styles
    if (variant === 'primary') {
      styles.push(stylesButton.primary);
    } else if (variant === 'secondary') {
      styles.push(stylesButton.secondary);
    } else if (variant === 'outline') {
      styles.push(stylesButton.outline);
    }
    
    // Size styles
    if (size === 'small') {
      styles.push(stylesButton.small);
    } else if (size === 'large') {
      styles.push(stylesButton.large);
    } else {
      styles.push(stylesButton.medium);
    }
    
    // Disabled style
    if (disabled) {
      styles.push(stylesButton.disabled);
    }
    
    return styles;
  };

  const getTextStyle = () => {
    const styles = [stylesButton.text];
    
    if (variant === 'primary') {
      styles.push(stylesButton.textPrimary);
    } else if (variant === 'secondary') {
      styles.push(stylesButton.textSecondary);
    } else if (variant === 'outline') {
      styles.push(stylesButton.textOutline);
    }
    
    if (size === 'small') {
      styles.push(stylesButton.textSmall);
    } else if (size === 'large') {
      styles.push(stylesButton.textLarge);
    }
    
    return styles;
  };

  return (
    <TouchableOpacity 
      style={[...getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? COLORS.primary : COLORS.white} />
      ) : (
        <Text style={[...getTextStyle(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const stylesButton = StyleSheet.create({
  base: {
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.sm,
  },
  primary: {
    backgroundColor: COLORS.primary,
  },
  secondary: {
    backgroundColor: COLORS.secondary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  small: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  medium: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  large: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: '600',
  },
  textPrimary: {
    color: COLORS.white,
  },
  textSecondary: {
    color: COLORS.white,
  },
  textOutline: {
    color: COLORS.primary,
  },
  textSmall: {
    fontSize: 14,
  },
  textLarge: {
    fontSize: 18,
  },
});
