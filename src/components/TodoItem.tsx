import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Dimensions,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Checkbox } from './Checkbox';
import { Todo } from '../types';
import { colors, spacing, typography, layout } from '../constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DELETE_THRESHOLD = -layout.deleteButtonWidth;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onUpdate: (title: string) => void;
  onDelete: () => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);
  
  const translateX = useSharedValue(0);
  const itemHeight = useSharedValue<number>(layout.todoItemHeight);
  const opacity = useSharedValue(1);
  const confirmScale = useSharedValue(1);
  const cancelScale = useSharedValue(1);

  const handleDelete = useCallback(() => {
    itemHeight.value = withTiming(0, { duration: 150 });
    opacity.value = withTiming(0, { duration: 150 }, () => {
      runOnJS(onDelete)();
    });
  }, [itemHeight, opacity, onDelete]);

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .onUpdate((event) => {
      const newValue = event.translationX;
      translateX.value = Math.min(0, newValue);
    })
    .onEnd((event) => {
      if (translateX.value < DELETE_THRESHOLD || event.velocityX < -500) {
        translateX.value = withTiming(-SCREEN_WIDTH, { duration: 150 });
        runOnJS(handleDelete)();
      } else {
        translateX.value = withTiming(0, { duration: 150 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const deleteButtonStyle = useAnimatedStyle(() => {
    const deleteOpacity = interpolate(
      translateX.value,
      [0, DELETE_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP
    );

    return {
      opacity: deleteOpacity,
    };
  });

  const containerStyle = useAnimatedStyle(() => ({
    height: itemHeight.value,
    opacity: opacity.value,
    overflow: 'hidden' as const,
  }));

  const handleTextPress = () => {
    if (!todo.completed) {
      setIsEditing(true);
      setEditText(todo.title);
    }
  };

  const handleSubmitEditing = () => {
    if (editText.trim()) {
      onUpdate(editText.trim());
    } else {
      setEditText(todo.title);
    }
    setIsEditing(false);
  };

  const handleBlur = () => {
  };

  const handleConfirmPress = () => {
    if (!editText.trim()) return;
    confirmScale.value = withTiming(0.9, { duration: 50 }, () => {
      confirmScale.value = withTiming(1, { duration: 50 });
    });
    onUpdate(editText.trim());
    setIsEditing(false);
  };

  const handleCancelPress = () => {
    cancelScale.value = withTiming(0.9, { duration: 50 }, () => {
      cancelScale.value = withTiming(1, { duration: 50 });
    });
    setEditText(todo.title);
    setIsEditing(false);
  };

  const confirmButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: confirmScale.value }],
    opacity: editText.trim() ? 1 : 0.4,
  }));

  const cancelButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cancelScale.value }],
  }));

  return (
    <Animated.View style={[styles.outerContainer, containerStyle]}>
      <Animated.View style={[styles.deleteButton, deleteButtonStyle]}>
        <Text style={styles.deleteText}>Delete</Text>
      </Animated.View>

      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.container, animatedStyle]}>
          <Checkbox checked={todo.completed} onToggle={onToggle} />
          
          {isEditing ? (
            <>
              <TextInput
                style={styles.input}
                value={editText}
                onChangeText={setEditText}
                onSubmitEditing={handleSubmitEditing}
                onBlur={handleBlur}
                autoFocus
                returnKeyType="done"
                selectTextOnFocus
              />
              <View style={styles.editButtonsContainer}>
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
            </>
          ) : (
            <Pressable onPress={handleTextPress} style={styles.textContainer}>
              <Text
                style={[
                  styles.text,
                  todo.completed && styles.textCompleted,
                ]}
                numberOfLines={1}
              >
                {todo.title}
              </Text>
            </Pressable>
          )}
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    position: 'relative',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    height: layout.todoItemHeight,
    backgroundColor: colors.background,
    gap: spacing.md,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    ...typography.body,
    color: colors.textPrimary,
  },
  textCompleted: {
    ...typography.bodyCompleted,
    color: colors.textCompleted,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    padding: 0,
  },
  deleteButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: layout.deleteButtonWidth,
    backgroundColor: colors.deleteBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    color: colors.deleteText,
    fontWeight: '600',
    fontSize: 14,
  },
  editButtonsContainer: {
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
