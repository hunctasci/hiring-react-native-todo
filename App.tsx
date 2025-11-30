import 'react-native-gesture-handler';
import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { TodoList, AddTodoInput, FAB } from './src/components';
import { useTodoStore } from './src/store/todoStore';
import { colors, spacing, typography } from './src/constants/theme';

export default function App() {
  const [isAdding, setIsAdding] = useState(false);
  const { todos, addTodo } = useTodoStore();

  const handleAddPress = useCallback(() => {
    if (isAdding) {
      Keyboard.dismiss();
      setIsAdding(false);
    } else {
      setIsAdding(true);
    }
  }, [isAdding]);

  const handleSubmit = useCallback(
    (title: string) => {
      addTodo(title);
      setIsAdding(false);
    },
    [addTodo]
  );

  const handleCancel = useCallback(() => {
    Keyboard.dismiss();
    setIsAdding(false);
  }, []);

  const dismissKeyboard = useCallback(() => {
    if (isAdding) {
      Keyboard.dismiss();
      setIsAdding(false);
    }
  }, [isAdding]);

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
        >
          <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <View style={styles.container}>
              <Animated.View
                entering={FadeIn.duration(200)}
                style={styles.header}
              >
                <Text style={styles.title}>tasked</Text>
              </Animated.View>

              <AddTodoInput
                isVisible={isAdding}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
              />

              <View style={styles.listContainer}>
                <TodoList todos={todos} />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>

        <FAB onPress={handleAddPress} isAdding={isAdding} />
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  listContainer: {
    flex: 1,
  },
});
