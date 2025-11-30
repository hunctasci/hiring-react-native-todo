import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolateColor,
  runOnJS,
} from 'react-native-reanimated';
import { colors, layout } from '../constants/theme';

interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Checkbox: React.FC<CheckboxProps> = ({ checked, onToggle }) => {
  const progress = useSharedValue(checked ? 1 : 0);
  const scale = useSharedValue(1);

  React.useEffect(() => {
    progress.value = withTiming(checked ? 1 : 0, { duration: 150 });
  }, [checked, progress]);

  const handlePress = () => {
    scale.value = withTiming(0.9, { duration: 50 }, () => {
      scale.value = withTiming(1, { duration: 50 });
    });
    runOnJS(onToggle)();
  };

  const containerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      [colors.checkboxUnchecked, colors.checkboxChecked]
    );

    return {
      backgroundColor,
      transform: [{ scale: scale.value }],
    };
  });

  const checkmarkStyle = useAnimatedStyle(() => {
    return {
      opacity: progress.value,
      transform: [{ scale: progress.value }],
    };
  });

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[styles.container, containerStyle]}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Animated.View style={[styles.checkmarkContainer, checkmarkStyle]}>
        <View style={styles.checkmark}>
          <View style={styles.checkmarkShort} />
          <View style={styles.checkmarkLong} />
        </View>
      </Animated.View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: layout.checkboxSize,
    height: layout.checkboxSize,
    borderRadius: layout.checkboxBorderRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    width: 12,
    height: 10,
    position: 'relative',
  },
  checkmarkShort: {
    position: 'absolute',
    width: 2,
    height: 6,
    backgroundColor: colors.checkmark,
    borderRadius: 1,
    transform: [{ rotate: '-45deg' }],
    left: 1,
    top: 3,
  },
  checkmarkLong: {
    position: 'absolute',
    width: 2,
    height: 10,
    backgroundColor: colors.checkmark,
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
    right: 2,
    top: -1,
  },
});

