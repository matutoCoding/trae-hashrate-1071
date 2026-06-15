import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  dateInfo?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, dateInfo }) => {
  return (
    <View className={styles.pageHeader}>
      <View className={styles.titleRow}>
        <Text className={styles.title}>{title}</Text>
        {subtitle && <Text className={styles.subtitle}>{subtitle}</Text>}
      </View>
      {dateInfo && <Text className={styles.dateInfo}>{dateInfo}</Text>}
    </View>
  );
};

export default PageHeader;
