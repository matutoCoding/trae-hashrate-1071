import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import styles from './index.module.scss';
import { rejuvenationStats, rejuvenationTasks, fieldBulbs } from '@/data/mock';

const statusClassMap: Record<string, string> = {
  '已完成': 'done',
  '处理中': 'progress',
  '待处理': 'pending'
};

const RejuvenationPage: React.FC = () => {
  const totalBulbs = fieldBulbs.reduce((s, f) => s + f.bulbCount, 0);
  const totalMother = fieldBulbs.reduce((s, f) => s + f.motherBulbs, 0);
  const totalDaughter = fieldBulbs.reduce((s, f) => s + f.daughterBulbs, 0);
  const totalRotten = fieldBulbs.reduce((s, f) => s + f.rottenBulbs, 0);
  const totalDiseased = fieldBulbs.reduce((s, f) => s + f.diseasedBulbs, 0);
  const lossRate = ((totalRotten + totalDiseased) / totalBulbs * 100).toFixed(1);

  return (
    <ScrollView scrollY className={styles.rejuvenationPage}>
      <PageHeader title="种球复壮" subtitle="种球生命周期管理" dateInfo="清洗消毒 → 低温贮藏 → 分级筛选 → 大田种植" />

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>数据概览</Text>
        </View>
        <View className={styles.statsGrid}>
          {rejuvenationStats.map((stat, i) => (
            <StatCard key={i} data={stat} />
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>复壮批次进度</Text>
          <Text className={styles.more} onClick={() => Taro.navigateTo({ url: '/pages/rejuvenation-detail/index' })}>详情 ›</Text>
        </View>
        <View className={styles.taskList}>
          {rejuvenationTasks.map(task => (
            <View
              key={task.id}
              className={styles.taskCard}
              onClick={() => Taro.navigateTo({ url: `/pages/rejuvenation-detail/index?id=${task.id}` })}
            >
              <View className={styles.taskHeader}>
                <Text className={styles.batchNo}>{task.batchNo}</Text>
                <Text className={`${styles.status} ${styles[task.status]}`}>{task.status}</Text>
              </View>
              <View className={styles.taskInfo}>
                <View className={styles.infoItem}>
                  <Text className={styles.value}>{(task.bulbCount / 1000).toFixed(1)}k</Text>
                  <Text className={styles.label}>种球数量</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.value}>{task.currentStage}/{task.stages.length}</Text>
                  <Text className={styles.label}>当前阶段</Text>
                </View>
              </View>
              <View className={styles.stages}>
                {task.stages.map((stage, idx) => (
                  <View key={idx} className={styles.stageItem}>
                    <View className={`${styles.stageDot} ${styles[statusClassMap[stage.status]]}`} />
                    <View className={styles.stageLine} />
                    <View className={styles.stageContent}>
                      <View className={styles.stageName}>
                        <Text className={styles.name}>阶段{idx + 1}：{stage.name}</Text>
                        <Text className={`${styles.stageStatus} ${styles[statusClassMap[stage.status]]}`}>{stage.status}</Text>
                      </View>
                      <Text className={styles.stageDesc}>{stage.description}</Text>
                      <Text className={styles.stageDate}>
                        {stage.startDate} {stage.endDate ? `~ ${stage.endDate}` : '（进行中）'}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>大田复壮统计</Text>
        </View>
        <View className={styles.fieldStats}>
          <View className={styles.statRow}>
            <Text className={styles.statLabel}>大田总面积</Text>
            <Text className={styles.statValue}>{fieldBulbs.reduce((s, f) => s + f.area, 0).toFixed(1)} 亩</Text>
          </View>
          <View className={styles.statRow}>
            <Text className={styles.statLabel}>种植种球总数</Text>
            <Text className={`${styles.statValue} ${styles.success}`}>{totalBulbs.toLocaleString()} 颗</Text>
          </View>
          <View className={styles.statRow}>
            <Text className={styles.statLabel}>母球数量</Text>
            <Text className={styles.statValue}>{totalMother.toLocaleString()} 颗</Text>
          </View>
          <View className={styles.statRow}>
            <Text className={styles.statLabel}>子球数量</Text>
            <Text className={`${styles.statValue} ${styles.warning}`}>{totalDaughter.toLocaleString()} 颗</Text>
          </View>
          <View className={styles.statRow}>
            <Text className={styles.statLabel}>烂球数</Text>
            <Text className={`${styles.statValue} ${styles.danger}`}>{totalRotten.toLocaleString()} 颗</Text>
          </View>
          <View className={styles.statRow}>
            <Text className={styles.statLabel}>病球数</Text>
            <Text className={`${styles.statValue} ${styles.danger}`}>{totalDiseased.toLocaleString()} 颗</Text>
          </View>
          <View className={styles.statRow}>
            <Text className={styles.statLabel}>种球损耗率</Text>
            <Text className={`${styles.statValue} ${styles.warning}`}>{lossRate}%</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default RejuvenationPage;
