import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import classnames from 'classnames';
import PageHeader from '@/components/PageHeader';
import styles from './index.module.scss';
import { dryingBatches, saffronGrades } from '@/data/mock';

const DryingGradingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'drying' | 'grading'>('drying');

  const totalWet = dryingBatches.reduce((s, b) => s + b.wetWeight, 0);
  const totalDry = dryingBatches.filter(b => b.status === '已完成').reduce((s, b) => s + b.dryWeight, 0);
  const avgRate = totalWet > 0 ? (totalDry / totalWet * 100).toFixed(1) : 0;

  const totalPremium = saffronGrades.filter(g => g.grade === '特级').reduce((s, g) => s + g.weight, 0);
  const totalFirst = saffronGrades.filter(g => g.grade === '一级').reduce((s, g) => s + g.weight, 0);
  const totalGraded = totalPremium + totalFirst;
  const premiumRatio = totalGraded > 0 ? (totalPremium / totalGraded * 100).toFixed(1) : 0;
  const firstRatio = totalGraded > 0 ? (totalFirst / totalGraded * 100).toFixed(1) : 0;

  return (
    <ScrollView scrollY className={styles.dryingPage}>
      <PageHeader
        title="烘干分级"
        subtitle="阴干烘干 · 等级分拣"
        dateInfo={`干出率约 ${avgRate}% · 特级占比 ${premiumRatio}%`}
      />

      <View className={styles.section}>
        <View className={styles.tabs}>
          <View
            className={classnames(styles.tab, activeTab === 'drying' && styles.active)}
            onClick={() => setActiveTab('drying')}
          >
            烘干批次
          </View>
          <View
            className={classnames(styles.tab, activeTab === 'grading' && styles.active)}
            onClick={() => setActiveTab('grading')}
          >
            花丝分级
          </View>
        </View>

        {activeTab === 'drying' ? (
          <>
            <View className={styles.sectionTitle}>
              <Text className={styles.title}>批次管理</Text>
              <Text className={styles.more}>共 {dryingBatches.length} 批</Text>
            </View>
            <View className={styles.batchList}>
              {dryingBatches.map(batch => {
                const now = new Date('2026-06-16T12:00:00');
                const start = new Date(batch.startDate);
                const elapsed = (now.getTime() - start.getTime()) / (1000 * 60 * 60);
                const progress = batch.status === '已完成' ? 100 : Math.min(100, (elapsed / batch.duration) * 100);

                return (
                  <View key={batch.id} className={styles.batchCard}>
                    <View className={styles.batchHeader}>
                      <View style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <Text className={styles.batchNo}>{batch.batchNo}</Text>
                        <Text className={`${styles.methodTag} ${styles[batch.dryingMethod]}`}>
                          {batch.dryingMethod}
                        </Text>
                      </View>
                      <Text className={`${styles.status} ${styles[batch.status]}`}>{batch.status}</Text>
                    </View>

                    <View className={styles.progressWrap}>
                      <View className={styles.progressHeader}>
                        <Text>{batch.temperature}°C · 预计 {batch.duration}h</Text>
                        <Text className={styles.progressPct}>{progress.toFixed(0)}%</Text>
                      </View>
                      <View className={styles.progressBar}>
                        <View
                          className={`${styles.progressFill} ${styles[batch.dryingMethod]}`}
                          style={{ width: `${progress}%` }}
                        />
                      </View>
                      <View className={styles.progressMeta}>
                        <Text>开始：{batch.startDate}</Text>
                        <Text>预计完成：{batch.endDate || '处理中'}</Text>
                      </View>
                    </View>

                    <View className={styles.batchStats}>
                      <View className={styles.stat}>
                        <Text className={styles.value}>{batch.wetWeight}g</Text>
                        <Text className={styles.label}>湿重</Text>
                      </View>
                      <View className={classnames(styles.stat, styles.highlight)}>
                        <Text className={styles.value}>{batch.dryWeight || '--'}g</Text>
                        <Text className={styles.label}>干重</Text>
                      </View>
                      <View className={styles.stat}>
                        <Text className={styles.value}>
                          {batch.dryWeight > 0 ? ((batch.dryWeight / batch.wetWeight) * 100).toFixed(1) : '--'}%
                        </Text>
                        <Text className={styles.label}>干出率</Text>
                      </View>
                      <View className={styles.stat}>
                        <Text className={styles.value}>{batch.operator}</Text>
                        <Text className={styles.label}>负责</Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          </>
        ) : (
          <View className={styles.gradeSection}>
            <View className={styles.gradeSummaryCard}>
              <View className={styles.gsHeader}>
                <Text className={styles.gsTitle}>花丝等级库存</Text>
                <Text className={styles.totalWeight}>{totalGraded.toFixed(1)}g</Text>
              </View>
              <View className={styles.gradeRows}>
                <View className={styles.gradeRow}>
                  <View className={`${styles.gradeBadge} ${styles['特级']}`}>
                    <Text className={styles.badgeLabel}>特</Text>
                    <Text className={styles.badgeSub}>PREMIUM</Text>
                  </View>
                  <View className={styles.gradeInfo}>
                    <Text className={styles.gradeName}>特级花丝</Text>
                    <Text className={styles.gradeStandard}>色深红有光泽 · 全根柱头 · 无黄根无碎丝</Text>
                    <View className={styles.barWrap}>
                      <View className={`${styles.barFill} ${styles['特级']}`} style={{ width: `${premiumRatio}%` }} />
                    </View>
                  </View>
                  <View className={styles.gradeWeight}>
                    <Text className={styles.weight}>{totalPremium.toFixed(1)}g</Text>
                    <Text className={styles.ratio}>占 {premiumRatio}%</Text>
                  </View>
                </View>
                <View className={styles.gradeRow}>
                  <View className={`${styles.gradeBadge} ${styles['一级']}`}>
                    <Text className={styles.badgeLabel}>1</Text>
                    <Text className={styles.badgeSub}>GRADE 1</Text>
                  </View>
                  <View className={styles.gradeInfo}>
                    <Text className={styles.gradeName}>一级花丝</Text>
                    <Text className={styles.gradeStandard}>色红棕 · 少量黄根 · 短碎率≤5%</Text>
                    <View className={styles.barWrap}>
                      <View className={`${styles.barFill} ${styles['一级']}`} style={{ width: `${firstRatio}%` }} />
                    </View>
                  </View>
                  <View className={styles.gradeWeight}>
                    <Text className={styles.weight}>{totalFirst.toFixed(1)}g</Text>
                    <Text className={styles.ratio}>占 {firstRatio}%</Text>
                  </View>
                </View>
              </View>
            </View>

            <View className={styles.sectionTitle}>
              <Text className={styles.title}>分级记录</Text>
            </View>
            <View className={styles.gradeList}>
              {saffronGrades.map(grade => (
                <View key={grade.id} className={styles.gradeCard}>
                  <View className={styles.gradeMain}>
                    <View className={`${styles.smallBadge} ${styles[grade.grade]}`}>
                      {grade.grade === '特级' ? '特' : '1'}
                    </View>
                    <View className={styles.gradeInfo}>
                      <Text className={styles.batch}>批次 DRY-0{grade.batchId}</Text>
                      <Text className={styles.meta}>质检员：{grade.inspector}</Text>
                    </View>
                  </View>
                  <View className={styles.gradeValue}>
                    <Text className={styles.weight}>{grade.weight}g</Text>
                    <Text className={styles.date}>{grade.date}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default DryingGradingPage;
