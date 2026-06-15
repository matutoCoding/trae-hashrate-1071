import React from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import PageHeader from '@/components/PageHeader';
import styles from './index.module.scss';
import { bulbGrades } from '@/data/mock';

const BulbGradingPage: React.FC = () => {
  const gradeSummary = bulbGrades.reduce((acc, g) => {
    if (!acc[g.grade]) {
      acc[g.grade] = { count: 0, weight: 0, minDiameter: g.minDiameter, maxDiameter: g.maxDiameter };
    }
    acc[g.grade].count += g.count;
    acc[g.grade].weight += g.weight;
    return acc;
  }, {} as Record<string, { count: number; weight: number; minDiameter: number; maxDiameter: number }>);

  const totalCount = Object.values(gradeSummary).reduce((s, g) => s + g.count, 0);
  const totalWeight = Object.values(gradeSummary).reduce((s, g) => s + g.weight, 0);

  const gradeOrder: ('特级' | '一级' | '二级' | '三级')[] = ['特级', '一级', '二级', '三级'];

  return (
    <ScrollView scrollY className={styles.gradingPage}>
      <PageHeader
        title="种球分级"
        subtitle="按直径大小分级筛选"
        dateInfo={`总量 ${totalCount.toLocaleString()}颗 / ${totalWeight}kg`}
      />

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>分级汇总</Text>
        </View>
        <View className={styles.gradeChart}>
          <Text className={styles.chartTitle}>种球分级占比（按数量）</Text>
          <View className={styles.gradeBarList}>
            {gradeOrder.map(grade => {
              const data = gradeSummary[grade] || { count: 0, weight: 0, minDiameter: 0, maxDiameter: 0 };
              const percent = totalCount > 0 ? (data.count / totalCount * 100) : 0;
              return (
                <View key={grade} className={styles.gradeBar}>
                  <View className={styles.gradeHeader}>
                    <View className={styles.gradeName}>
                      <View className={`${styles.gradeBadge} ${styles[grade]}`}>
                        {grade === '特级' ? '特' : grade === '一级' ? '1' : grade === '二级' ? '2' : '3'}
                      </View>
                      <Text className={styles.name}>{grade}</Text>
                      <Text className={styles.diameter}>Φ{data.minDiameter}-{data.maxDiameter}mm</Text>
                    </View>
                    <Text className={styles.gradeCount}>{data.count.toLocaleString()}颗</Text>
                  </View>
                  <View className={styles.barWrap}>
                    <View className={`${styles.barFill} ${styles[grade]}`} style={{ width: `${percent}%` }} />
                  </View>
                  <Text className={styles.gradeWeight}>
                    重量 {data.weight}kg · 占比 {percent.toFixed(1)}%
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>分级记录</Text>
        </View>
        <View className={styles.recordList}>
          {bulbGrades.map(record => (
            <View key={record.id} className={styles.recordCard}>
              <View className={styles.recordHeader}>
                <View className={`${styles.gradeBadge} ${styles[record.grade]}`}>{record.grade}</View>
                <Text className={styles.date}>{record.date}</Text>
              </View>
              <View className={styles.recordStats}>
                <View className={styles.stat}>
                  <Text className={styles.value}>{record.count.toLocaleString()}</Text>
                  <Text className={styles.label}>数量(颗)</Text>
                </View>
                <View className={styles.stat}>
                  <Text className={styles.value}>{record.weight}</Text>
                  <Text className={styles.label}>重量(kg)</Text>
                </View>
                <View className={styles.stat}>
                  <Text className={styles.value}>Φ{record.minDiameter}+</Text>
                  <Text className={styles.label}>直径(mm)</Text>
                </View>
              </View>
              <Text className={styles.recordFooter}>操作员：{record.operator}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ height: 140 }} />

      <View className={styles.actionBar}>
        <Button className={`${styles.btn} ${styles.secondary}`} onClick={() => Taro.showToast({ title: '扫码功能', icon: 'none' })}>
          扫码录入
        </Button>
        <Button className={`${styles.btn} ${styles.primary}`} onClick={() => Taro.showToast({ title: '新增分级', icon: 'none' })}>
          新增分级记录
        </Button>
      </View>
    </ScrollView>
  );
};

export default BulbGradingPage;
