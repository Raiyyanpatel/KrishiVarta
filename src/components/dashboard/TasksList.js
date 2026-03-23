/**
 * TasksList.js
 * 
 * PURPOSE:
 * - Displays upcoming farm tasks with priority indicators
 * - Shows task title, due date, and priority level
 * 
 * CONTENTS:
 * - List of task items
 * - Priority badges (High, Medium, Low) with color coding
 * - Due date display
 * - Checkbox to mark tasks complete
 * - Empty state for no tasks
 * 
 * PROPS:
 * - tasks (Array): Array of task objects
 * - onTaskPress (function): Handler for task selection
 * - onTaskComplete (function): Handler for task completion
 * 
 * IMPORTANT:
 * - Priority colors: Red (High), Orange (Medium), Green (Low)
 * - Shows up to 5 upcoming tasks on dashboard
 * - Tasks sorted by due date and priority
 * - Completed tasks are filtered out
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import Card from '../common/Card';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import { formatDate } from '../../utils/dateHelpers';
import { LanguageContext } from '../../context/LanguageContext';

const TasksList = ({ tasks, onTaskPress, onTaskComplete }) => {
  const { strings } = React.useContext(LanguageContext);

  // Get priority color
  const getPriorityColor = (priority) => {
    const colorMap = {
      High: COLORS.PRIORITY_HIGH,
      Medium: COLORS.PRIORITY_MEDIUM,
      Low: COLORS.PRIORITY_LOW,
    };

    return colorMap[priority] || COLORS.TEXT_SECONDARY;
  };

  // Get priority icon
  const getPriorityIcon = (priority) => {
    const iconMap = {
      High: 'priority-high',
      Medium: 'remove',
      Low: 'arrow-downward',
    };

    return iconMap[priority] || 'remove';
  };

  const renderTaskItem = ({ item }) => (
    <TouchableOpacity
      style={styles.taskItem}
      onPress={() => onTaskPress(item)}
      activeOpacity={0.7}
    >
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => onTaskComplete(item.id)}
      >
        <Icon
          name={item.completed ? 'check-box' : 'check-box-outline-blank'}
          size={24}
          color={item.completed ? COLORS.SUCCESS : COLORS.TEXT_DISABLED}
        />
      </TouchableOpacity>

      <View style={styles.taskInfo}>
        <Text
          style={[
            styles.taskTitle,
            item.completed && styles.taskTitleCompleted,
          ]}
        >
          {item.title}
        </Text>

        <View style={styles.taskMeta}>
          <View
            style={[
              styles.priorityBadge,
              { backgroundColor: getPriorityColor(item.priority) + '20' },
            ]}
          >
            <Icon
              name={getPriorityIcon(item.priority)}
              size={12}
              color={getPriorityColor(item.priority)}
            />
            <Text
              style={[
                styles.priorityText,
                { color: getPriorityColor(item.priority) },
              ]}
            >
              {strings.TASKS[item.priority.toUpperCase()] || item.priority}
            </Text>
          </View>

          {item.dueDate && (
            <Text style={styles.dueDate}>
              {strings.TASKS.DUE_PREFIX} {formatDate(item.dueDate, 'short')}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <Card title={strings.DASHBOARD.UPCOMING_TASKS}>
      {tasks.length > 0 ? (
        <FlatList
          data={tasks}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Icon name="task-alt" size={48} color={COLORS.TEXT_DISABLED} />
          <Text style={styles.emptyText}>{strings.TASKS.NO_TASKS}</Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  checkbox: {
    marginRight: SPACING.MEDIUM,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.MEDIUM,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.EXTRA_SMALL,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.TEXT_DISABLED,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.MEDIUM,
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.SMALL,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.SMALL,
    gap: 4,
  },
  priorityText: {
    fontSize: FONTS.SIZE.TINY,
    fontWeight: FONTS.WEIGHT.MEDIUM,
  },
  dueDate: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.LARGE,
  },
  emptyText: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.SMALL,
  },
});

export default TasksList;
