import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import classnames from 'classnames';
import PageHeader from '@/components/PageHeader';
import styles from './index.module.scss';
import { pickRecords, peelRecords } from '@/data/mock';

const FlowerPickingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pick' | 'peel'>('pick');

  const todayPick = pickRecords.filter(r => r.date === '2026-06-16');
  const todayPeel = peelRecords.filter(r => r.date === '2026-06-16');
  const totalFlowers = todayPick.reduce((s, r) => s + r.flowerCount, 0);
  const totalStigma = todayPeel.reduce((s, r) => s + r.stigmaWeight, 0);
  const totalWage = todayPick.reduce((s, r) => s + r.flowerCount * 0.15, 0) + todayPeel.reduce((s, r) => s + r.amount, 0);

  const sortedPick = [...todayPick].sort((a, b) => b.flowerCount - a.flowerCount);
  const sortedPeel = [...todayPeel].sort((a, b) => b.stigmaWeight - a.stigmaWeight);

  const getRankClass = (index: number) => {
    if (index === 0) return 'top1';
    if (index === 1) return 'top2';
    if (index === 2) return 'top3';
    return 'normal';
  };

  return (
    <ScrollView scrollY className={styles.pickingPage}>
      <PageHeader
        title="采花剥丝"
        subtitle="花朵采摘 · 柱头剥离"
        dateInfo={`2026年6月16日 今日采摘 ${totalFlowers.toLocaleString()}朵`}
      />

      <View className={styles.section}>
        <View className={styles.summaryCard}>
          <View className={styles.summaryRow}>
            <View className={styles.summaryItem}>
              <Text className={styles.value}>{(totalFlowers / 1000).toFixed(1)}k</Text>
              <Text className={styles.label}>采摘花朵</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.value}>{totalStigma.toFixed(1)}g</Text>
              <Text className={styles.label}>花丝产出</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.value}>¥{totalWage.toFixed(0)}</Text>
              <Text className={styles.label}>计件工资</Text>
            </View>
          </View>
        </View>

        <View className={styles.tabs}>
          <View
            className={classnames(styles.tab, activeTab === 'pick' && styles.active)}
            onClick={() => setActiveTab('pick')}
          >
            采摘记录
          </View>
          <View
            className={classnames(styles.tab, activeTab === 'peel' && styles.active)}
            onClick={() => setActiveTab('peel')}
          >
            剥丝记录
          </View>
        </View>

        {activeTab === 'pick' ? (
          <>
            <View className={styles.workerRank}>
              <Text className={styles.rankTitle}>🏆 今日采摘排行榜</Text>
              <View className={styles.rankList}>
                {sortedPick.map((r, idx) => (
                  <View key={r.id} className={styles.rankItem}>
                    <View className={`${styles.rankNo} ${styles[getRankClass(idx)]}`}>
                      {idx + 1}
                    </View>
                    <View className={styles.avatar}>
                      {r.workerName.charAt(0)}
                    </View>
                    <View className={styles.workerInfo}>
                      <Text className={styles.name}>{r.workerName}</Text>
                      <Text className={styles.time}>{r.startTime} - {r.endTime}</Text>
                    </View>
                    <View className={styles.workerCount}>
                      <Text className={styles.count}>{r.flowerCount.toLocaleString()}</Text>
                      <Text className={styles.wage}>¥{(r.flowerCount * 0.15).toFixed(0)}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            <View className={styles.sectionTitle}>
              <Text className={styles.title}>采摘明细</Text>
            </View>
            <View className={styles.pickList}>
              {pickRecords.map(record => (
                <View key={record.id} className={styles.pickCard}>
                  <View className={styles.pickHeader}>
                    <Text className={styles.workerName}>
                      <View className={styles.avatar}>{record.workerName.charAt(0)}</View>
                      {record.workerName}
                    </Text>
                    <Text className={styles.dateTag}>{record.date}</Text>
                  </View>
                  <View className={styles.pickStats}>
                    <View className={styles.stat}>
                      <Text className={styles.value}>{record.flowerCount.toLocaleString()}</Text>
                      <Text className={styles.label}>采摘数量(朵)</Text>
                    </View>
                    <View className={classnames(styles.stat, styles.highlight)}>
                      <Text className={styles.value}>¥{(record.flowerCount * 0.15).toFixed(2)}</Text>
                      <Text className={styles.label}>计件工资</Text>
                    </View>
                    <View className={styles.stat}>
                      <Text className={styles.value}>{`R${record.roomId}`}</Text>
                      <Text className={styles.label}>开花室</Text>
                    </View>
                  </View>
                  <View className={styles.pickMeta}>
                    <Text>⏰ 工时 {record.startTime} - {record.endTime}</Text>
                    <Text>工号 {record.workerId}</Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        ) : (
          <>
            <View className={styles.workerRank}>
              <Text className={styles.rankTitle}>✨ 今日剥丝排行榜</Text>
              <View className={styles.rankList}>
                {sortedPeel.map((r, idx) => (
                  <View key={r.id} className={styles.rankItem}>
                    <View className={`${styles.rankNo} ${styles[getRankClass(idx)]}`}>
                      {idx + 1}
                    </View>
                    <View className={styles.avatar} style={{ background: 'linear-gradient(135deg, #FAAD14, #E6A23C)' }}>
                      {r.workerName.charAt(0)}
                    </View>
                    <View className={styles.workerInfo}>
                      <Text className={styles.name}>{r.workerName}</Text>
                      <Text className={styles.time}>出丝率 {((r.stigmaWeight / r.flowerCount) * 100).toFixed(2)}%</Text>
                    </View>
                    <View className={styles.workerCount}>
                      <Text className={styles.count}>{r.stigmaWeight.toFixed(1)}g</Text>
                      <Text className={styles.wage}>¥{r.amount}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            <View className={styles.sectionTitle}>
              <Text className={styles.title}>剥丝明细</Text>
            </View>
            <View className={styles.peelList}>
              {peelRecords.map(record => (
                <View key={record.id} className={styles.peelCard}>
                  <View className={styles.peelHeader}>
                    <Text className={styles.worker}>
                      <View className={styles.avatar}>{record.workerName.charAt(0)}</View>
                      {record.workerName}
                    </Text>
                    <Text className={styles.amount}>¥{record.amount.toFixed(0)}</Text>
                  </View>
                  <View className={styles.peelStats}>
                    <View className={styles.stat}>
                      <Text className={styles.value}>{record.flowerCount.toLocaleString()}</Text>
                      <Text className={styles.label}>处理花朵(朵)</Text>
                    </View>
                    <View className={styles.stat}>
                      <Text className={styles.value}>{record.stigmaWeight.toFixed(1)}g</Text>
                      <Text className={styles.label}>花丝重量</Text>
                    </View>
                    <View className={styles.stat}>
                      <Text className={styles.value}>{((record.stigmaWeight / record.flowerCount) * 100).toFixed(2)}%</Text>
                      <Text className={styles.label}>出丝率</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
};

export default FlowerPickingPage;
