import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import type { TaskItem } from '@/types/saffron';

interface TaskItemProps {
  data: TaskItem;
}

const priorityMap = {
  '高': 'high',
  '中': 'medium',
  '低': 'low'
};

const statusMap = {
  '待处理': 'pending',
  '进行中': 'progress',
  '已完成': 'done'
};

const TaskItemComponent: React.FC<TaskItemProps> = ({ data }) => {
  return (
    <View className={styles.taskItem}>
      <View className={styles.header}>
        <Text className={styles.title}>{data.title}</Text>
        <Text className={classnames(styles.priority, styles[priorityMap[data.priority]])}>
          {data.priority}
        </Text>
      </View>
      <Text className={styles.description}>{data.description}</Text>
      <View className={styles.footer}>
        <View className={styles.meta}>
          <Text className={styles.item}>⏰ {data.deadline}</Text>
          <Text className={styles.item}>👤 {data.assignee}</Text>
        </View>
        <Text className={classnames(styles.status, styles[statusMap[data.status]])}>
          {data.status}
        </Text>
      </View>
    </View>
  );
};

export default TaskItemComponent;
