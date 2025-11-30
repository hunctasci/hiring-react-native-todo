import React, { useCallback } from 'react';
import { StyleSheet, View, Text, FlatList, ListRenderItem } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { TodoItem } from './TodoItem';
import { Todo } from '../types';
import { colors, spacing, typography } from '../constants/theme';
import { useTodoStore } from '../store/todoStore';

interface TodoListProps {
  todos: Todo[];
}

const AnimatedView = Animated.View;

export const TodoList: React.FC<TodoListProps> = ({ todos }) => {
  const { toggleTodo, updateTodo, deleteTodo } = useTodoStore();

  const renderItem = useCallback(
    ({ item }: { item: Todo }) => (
      <AnimatedView
        entering={FadeIn.duration(150)}
        exiting={FadeOut.duration(150)}
      >
        <TodoItem
          todo={item}
          onToggle={() => toggleTodo(item.id)}
          onUpdate={(title) => updateTodo(item.id, title)}
          onDelete={() => deleteTodo(item.id)}
        />
      </AnimatedView>
    ),
    [toggleTodo, updateTodo, deleteTodo]
  );

  const keyExtractor = useCallback((item: Todo) => item.id, []);

  const sortedTodos = React.useMemo(() => {
    const active = todos.filter((t) => !t.completed);
    const completed = todos.filter((t) => t.completed);
    return [...active, ...completed];
  }, [todos]);

  if (todos.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No tasks yet</Text>
        <Text style={styles.emptySubtext}>Tap + to add your first task</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={sortedTodos}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      bounces={true}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    fontSize: 20,
    fontWeight: '500',
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    ...typography.body,
    color: colors.textSecondary,
    fontSize: 16,
  },
});

