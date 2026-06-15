import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import type { StatItem } from '@/types/saffron';

interface StatCardProps {
  data: StatItem;
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({ data, className }) => {
  return (
    <View className={classnames(styles.statCard, className)}>
      <Text className={styles.label}>{data.label}</Text>
      <View className={styles.valueRow}>
        <Text className={styles.value}>{data.value}</Text>
        {data.unit && <Text className={styles.unit}>{data.unit}</Text>}
      </View>
      {data.trendValue && (
        <Text className={classnames(styles.trend, data.trend)}>
          {data.trend === 'up' ? '↑' : '↓'} {data.trendValue}
        </Text>
      )}
    </View>
  );
};

export default StatCard;
