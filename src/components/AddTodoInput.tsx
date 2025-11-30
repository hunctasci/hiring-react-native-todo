import React, { useRef, useEffect } from 'react';
import { StyleSheet, TextInput, View, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { Checkbox } from './Checkbox';
import { colors, spacing, typography, layout } from '../constants/theme';

interface AddTodoInputProps {
  isVisible: boolean;
  onSubmit: (title: string) => void;
  onCancel: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const AddTodoInput: React.FC<AddTodoInputProps> = ({
  isVisible,
  onSubmit,
  onCancel,
}) => {
  const [text, setText] = React.useState('');
  const inputRef = useRef<TextInput>(null);
  const confirmScale = useSharedValue(1);
  const cancelScale = useSharedValue(1);

  useEffect(() => {
    if (isVisible) {
      setText('');
      const timeout = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [isVisible]);

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text.trim());
      setText('');
    }
  };

  const handleConfirmPress = () => {
    if (!text.trim()) return;
    confirmScale.value = withTiming(0.9, { duration: 50 }, () => {
      confirmScale.value = withTiming(1, { duration: 50 });
    });
    handleSubmit();
  };

  const handleCancelPress = () => {
    cancelScale.value = withTiming(0.9, { duration: 50 }, () => {
      cancelScale.value = withTiming(1, { duration: 50 });
    });
    onCancel();
  };

  const confirmButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: confirmScale.value }],
    opacity: text.trim() ? 1 : 0.4,
  }));

  const cancelButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cancelScale.value }],
  }));

  if (!isVisible) return null;

  return (
    <Animated.View
      entering={FadeIn.duration(150)}
      exiting={FadeOut.duration(100)}
      style={styles.container}
    >
      <View style={styles.inputRow}>
        <Checkbox checked={false} onToggle={() => {}} />
        <TextInput
          ref={inputRef}
          style={styles.input}
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleSubmit}
          placeholder=""
          placeholderTextColor={colors.textSecondary}
          returnKeyType="done"
          autoCapitalize="sentences"
        />
        <View style={styles.buttonsContainer}>
          <AnimatedPressable
            onPress={handleConfirmPress}
            style={[styles.confirmButton, confirmButtonStyle]}
          >
            <View style={styles.checkmarkContainer}>
              <View style={styles.checkmarkShort} />
              <View style={styles.checkmarkLong} />
            </View>
          </AnimatedPressable>

          <AnimatedPressable
            onPress={handleCancelPress}
            style={[styles.cancelButton, cancelButtonStyle]}
          >
            <View style={styles.cancelIconContainer}>
              <View style={[styles.cancelLine, styles.cancelLine1]} />
              <View style={[styles.cancelLine, styles.cancelLine2]} />
            </View>
          </AnimatedPressable>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.inputBackground,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    height: layout.inputHeight,
    gap: spacing.md,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    padding: 0,
  },
  buttonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  confirmButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkContainer: {
    width: 12,
    height: 10,
    position: 'relative',
  },
  checkmarkShort: {
    position: 'absolute',
    width: 2,
    height: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
    transform: [{ rotate: '-45deg' }],
    left: 1,
    top: 3,
  },
  checkmarkLong: {
    position: 'absolute',
    width: 2,
    height: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
    right: 2,
    top: -1,
  },
  cancelButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.deleteBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelIconContainer: {
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelLine: {
    position: 'absolute',
    width: 16,
    height: 2.5,
    backgroundColor: '#FFFFFF',
    borderRadius: 1.25,
  },
  cancelLine1: {
    transform: [{ rotate: '45deg' }],
  },
  cancelLine2: {
    transform: [{ rotate: '-45deg' }],
  },
});

