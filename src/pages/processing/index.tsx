import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import FeatureCard from '@/components/FeatureCard';
import styles from './index.module.scss';
import { processingStats, pickRecords, peelRecords, dryingBatches, saffronGrades } from '@/data/mock';

const ProcessingPage: React.FC = () => {
  const features = [
    { icon: '✂️', iconType: 'gold' as const, title: '采花剥丝', desc: '采摘与剥离管理', path: '/pages/flower-picking/index' },
    { icon: '🔥', iconType: 'primary' as const, title: '烘干分级', desc: '阴干烘干分拣', path: '/pages/drying-grading/index' },
  ];

  const totalPremium = saffronGrades.filter(g => g.grade === '特级').reduce((s, g) => s + g.weight, 0);
  const totalFirst = saffronGrades.filter(g => g.grade === '一级').reduce((s, g) => s + g.weight, 0);

  const todayPick = pickRecords.filter(r => r.date === '2026-06-16').reduce((s, r) => s + r.flowerCount, 0);
  const todayPeel = peelRecords.filter(r => r.date === '2026-06-16').reduce((s, r) => s + r.stigmaWeight, 0);

  return (
    <ScrollView scrollY className={styles.processingPage}>
      <PageHeader title="采烘管理" subtitle="采花·剥丝·烘干·分级" dateInfo={`今日采摘 ${todayPick.toLocaleString()}朵 / 花丝 ${todayPeel.toFixed(1)}g`} />

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>数据概览</Text>
        </View>
        <View className={styles.statsGrid}>
          {processingStats.map((stat, i) => (
            <StatCard key={i} data={stat} />
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>核心功能</Text>
        </View>
        <View className={styles.featureGrid}>
          {features.map((f, i) => (
            <FeatureCard key={i} icon={f.icon} iconType={f.iconType} title={f.title} desc={f.desc} path={f.path} />
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>今日采摘记录</Text>
          <Text className={styles.more} onClick={() => Taro.navigateTo({ url: '/pages/flower-picking/index' })}>全部 ›</Text>
        </View>
        <View className={styles.pickList}>
          {pickRecords.filter(r => r.date === '2026-06-16').map(record => (
            <View key={record.id} className={styles.pickCard}>
              <View className={styles.pickHeader}>
                <Text className={styles.worker}>👤 {record.workerName}</Text>
                <Text className={styles.date}>{record.startTime}-{record.endTime}</Text>
              </View>
              <View className={styles.pickStats}>
                <View className={styles.stat}>
                  <Text className={styles.value}>{record.flowerCount.toLocaleString()}</Text>
                  <Text className={styles.label}>采摘(朵)</Text>
                </View>
              </View>
              <View className={styles.pickFooter}>
                <Text>计件工资: ¥{(record.flowerCount * 0.15).toFixed(2)}</Text>
                <Text>{`开花室${record.roomId}`}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>烘干批次监控</Text>
          <Text className={styles.more} onClick={() => Taro.navigateTo({ url: '/pages/drying-grading/index' })}>全部 ›</Text>
        </View>
        <View className={styles.dryingList}>
          {dryingBatches.map(batch => {
            const now = new Date('2026-06-16T12:00:00');
            const start = new Date(batch.startDate);
            const elapsed = (now.getTime() - start.getTime()) / (1000 * 60 * 60);
            const progress = batch.status === '已完成' ? 100 : Math.min(100, (elapsed / batch.duration) * 100);

            return (
              <View key={batch.id} className={styles.dryingCard}>
                <View className={styles.dryingHeader}>
                  <Text className={styles.batch}>{batch.batchNo}</Text>
                  <Text className={`${styles.status} ${styles[batch.status]}`}>{batch.status}</Text>
                </View>
                <View className={styles.progressWrap}>
                  <View className={styles.progressInfo}>
                    <Text>{batch.dryingMethod} · {batch.temperature}°C</Text>
                    <Text>{progress.toFixed(0)}%</Text>
                  </View>
                  <View className={styles.progressBar}>
                    <View className={styles.progressFill} style={{ width: `${progress}%` }} />
                  </View>
                </View>
                <View className={styles.dryingInfo}>
                  <View className={styles.infoItem}>
                    <Text className={styles.value}>{batch.wetWeight}g</Text>
                    <Text className={styles.label}>湿重</Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.value}>{batch.dryWeight || '--'}g</Text>
                    <Text className={styles.label}>干重</Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.value}>{batch.duration}h</Text>
                    <Text className={styles.label}>时长</Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.value}>{batch.operator}</Text>
                    <Text className={styles.label}>负责</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>花丝库存分级</Text>
        </View>
        <View className={styles.gradeSummary}>
          <View className={styles.gradeRow}>
            <View className={`${styles.gradeBadge} ${styles['特级']}`}>特</View>
            <View className={styles.gradeInfo}>
              <Text className={styles.gradeName}>特级花丝</Text>
              <Text className={styles.gradeDetail}>色深红·全根柱头·无黄根</Text>
            </View>
            <Text className={styles.gradeWeight}>{totalPremium.toFixed(1)}g</Text>
          </View>
          <View className={styles.gradeRow}>
            <View className={`${styles.gradeBadge} ${styles['一级']}`}>1</View>
            <View className={styles.gradeInfo}>
              <Text className={styles.gradeName}>一级花丝</Text>
              <Text className={styles.gradeDetail}>色红棕·少量黄根·短碎≤5%</Text>
            </View>
            <Text className={styles.gradeWeight}>{totalFirst.toFixed(1)}g</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default ProcessingPage;
