import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import FeatureCard from '@/components/FeatureCard';
import TaskItemComponent from '@/components/TaskItem';
import styles from './index.module.scss';
import { homeStats, tasks } from '@/data/mock';

const HomePage: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);

  const features = [
    { icon: '🔍', iconType: 'primary' as const, title: '种球分级', path: '/pages/bulb-grading/index' },
    { icon: '🌸', iconType: 'saffron' as const, title: '室内开花', path: '/pages/indoor-flowering/index' },
    { icon: '🌱', iconType: 'agriculture' as const, title: '大田球茎', path: '/pages/field-bulb/index' },
    { icon: '✂️', iconType: 'gold' as const, title: '采花剥丝', path: '/pages/flower-picking/index' },
    { icon: '🔥', iconType: 'primary' as const, title: '烘干分级', path: '/pages/drying-grading/index' },
    { icon: '🌿', iconType: 'agriculture' as const, title: '种球复壮', path: '/pages/rejuvenation-detail/index' },
    { icon: '📋', iconType: 'info' as const, title: '采摘计件', desc: '工资统计', path: '/pages/flower-picking/index?tab=piecework' },
    { icon: '💰', iconType: 'gold' as const, title: '销售结算', path: '/pages/sales-detail/index' },
  ];

  const onPullDownRefresh = useCallback(() => {
    console.log('[Home] Pull down refresh');
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
    }, 1500);
  }, []);

  React.useEffect(() => {
    Taro.eventCenter.on('__taroPullDownRefresh', onPullDownRefresh);
    return () => {
      Taro.eventCenter.off('__taroPullDownRefresh', onPullDownRefresh);
    };
  }, [onPullDownRefresh]);

  const today = new Date();
  const dateStr = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日`;
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  return (
    <ScrollView scrollY className={styles.homePage} refresherEnabled refresherTriggered={refreshing} onRefresherRefresh={onPullDownRefresh}>
      <PageHeader
        title="藏红花种植基地"
        subtitle="种植技术员版"
        dateInfo={`${dateStr} ${weekDays[today.getDay()]}`}
      />

      <View className={styles.statsGrid}>
        {homeStats.map((stat, index) => (
          <StatCard key={index} data={stat} />
        ))}
      </View>

      <View className={styles.quickActions}>
        <View className={styles.actionCard} onClick={() => Taro.navigateTo({ url: '/pages/flower-picking/index' })}>
          <Text className={styles.actionIcon}>🌸</Text>
          <Text className={styles.actionTitle}>今日采摘</Text>
          <Text className={styles.actionValue}>
            2,860<Text className={styles.unit}>朵</Text>
          </Text>
          <Text className={styles.actionDesc}>6人作业 · 较昨日 +12%</Text>
        </View>
        <View className={`${styles.actionCard} ${styles.gold}`} onClick={() => Taro.navigateTo({ url: '/pages/flower-picking/index?tab=peel' })}>
          <Text className={styles.actionIcon}>✂️</Text>
          <Text className={styles.actionTitle}>今日剥丝</Text>
          <Text className={styles.actionValue}>
            142.8<Text className={styles.unit}>g</Text>
          </Text>
          <Text className={styles.actionDesc}>特级 38.6g · 一级 104.2g</Text>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>功能导航</Text>
        </View>
        <View className={styles.featureGrid}>
          {features.map((f, i) => (
            <FeatureCard key={i} icon={f.icon} iconType={f.iconType} title={f.title} desc={f.desc} path={f.path} />
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>今日任务</Text>
          <Text className={styles.more}>查看全部 ›</Text>
        </View>
      </View>

      <View className={styles.taskList}>
        {tasks.map(task => (
          <TaskItemComponent key={task.id} data={task} />
        ))}
      </View>
    </ScrollView>
  );
};

export default HomePage;
