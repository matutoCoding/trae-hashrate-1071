import React from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import PageHeader from '@/components/PageHeader';
import styles from './index.module.scss';
import { fieldBulbs } from '@/data/mock';

const FieldBulbPage: React.FC = () => {
  const totalArea = fieldBulbs.reduce((s, f) => s + f.area, 0);
  const totalBulbs = fieldBulbs.reduce((s, f) => s + f.bulbCount, 0);
  const totalMother = fieldBulbs.reduce((s, f) => s + f.motherBulbs, 0);
  const totalDaughter = fieldBulbs.reduce((s, f) => s + f.daughterBulbs, 0);
  const totalRotten = fieldBulbs.reduce((s, f) => s + f.rottenBulbs, 0);
  const totalDiseased = fieldBulbs.reduce((s, f) => s + f.diseasedBulbs, 0);
  const totalLoss = totalRotten + totalDiseased;
  const healthyCount = totalBulbs - totalLoss;

  return (
    <ScrollView scrollY className={styles.fieldPage}>
      <PageHeader
        title="大田球茎"
        subtitle="母球子球分离 · 病球剔除"
        dateInfo={`总面积 ${totalArea.toFixed(1)}亩 · 总种球 ${(totalBulbs / 10000).toFixed(1)}万颗`}
      />

      <View className={styles.section}>
        <View className={styles.statsRow}>
          <View className={`${styles.statItem} ${styles.success}`}>
            <Text className={styles.value}>{(totalArea).toFixed(1)}</Text>
            <Text className={styles.label}>面积(亩)</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.value}>{(totalMother / 1000).toFixed(0)}k</Text>
            <Text className={styles.label}>母球数</Text>
          </View>
          <View className={`${styles.statItem} ${styles.warning}`}>
            <Text className={styles.value}>{(totalDaughter / 1000).toFixed(0)}k</Text>
            <Text className={styles.label}>子球数</Text>
          </View>
          <View className={`${styles.statItem} ${styles.danger}`}>
            <Text className={styles.value}>{((totalLoss / totalBulbs) * 100).toFixed(1)}%</Text>
            <Text className={styles.label}>损耗率</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>大田区块详情</Text>
        </View>
        <View className={styles.fieldList}>
          {fieldBulbs.map(field => {
            const total = field.bulbCount;
            const loss = field.rottenBulbs + field.diseasedBulbs;
            const healthy = total - loss;
            const lossRate = (loss / total * 100).toFixed(1);

            return (
              <View key={field.id} className={styles.fieldCard}>
                <View className={styles.fieldHeader}>
                  <Text className={styles.fieldName}>🌾 {field.fieldNo}</Text>
                  <Text className={`${styles.status} ${styles[field.status]}`}>{field.status}</Text>
                </View>
                <Text className={styles.fieldArea}>📐 {field.area} 亩</Text>

                <View className={styles.bulbStats}>
                  <View className={`${styles.bsItem} ${styles.mother}`}>
                    <Text className={styles.bsValue}>{(field.motherBulbs / 1000).toFixed(1)}k</Text>
                    <Text className={styles.bsLabel}>母球</Text>
                  </View>
                  <View className={`${styles.bsItem} ${styles.daughter}`}>
                    <Text className={styles.bsValue}>{(field.daughterBulbs / 1000).toFixed(1)}k</Text>
                    <Text className={styles.bsLabel}>子球</Text>
                  </View>
                  <View className={`${styles.bsItem} ${styles.rotten}`}>
                    <Text className={styles.bsValue}>{field.rottenBulbs}</Text>
                    <Text className={styles.bsLabel}>烂球</Text>
                  </View>
                  <View className={`${styles.bsItem} ${styles.diseased}`}>
                    <Text className={styles.bsValue}>{field.diseasedBulbs}</Text>
                    <Text className={styles.bsLabel}>病球</Text>
                  </View>
                </View>

                <View className={styles.lossBar}>
                  <View className={styles.lossHeader}>
                    <Text>种球健康分布</Text>
                    <Text className={styles.lossRate}>损耗 {lossRate}%</Text>
                  </View>
                  <View className={styles.barWrap}>
                    <View className={styles.healthyBar} style={{ width: `${(healthy / total * 100)}%` }} />
                    <View className={styles.rottenBar} style={{ width: `${(field.rottenBulbs / total * 100)}%` }} />
                    <View className={styles.diseasedBar} style={{ width: `${(field.diseasedBulbs / total * 100)}%` }} />
                  </View>
                  <View className={styles.legend}>
                    <View className={styles.legendItem}>
                      <View className={`${styles.dot} ${styles.healthy}`} />
                      <Text>健康 {(healthy / total * 100).toFixed(0)}%</Text>
                    </View>
                    <View className={styles.legendItem}>
                      <View className={`${styles.dot} ${styles.rotten}`} />
                      <Text>烂球 {(field.rottenBulbs / total * 100).toFixed(0)}%</Text>
                    </View>
                    <View className={styles.legendItem}>
                      <View className={`${styles.dot} ${styles.diseased}`} />
                      <Text>病球 {(field.diseasedBulbs / total * 100).toFixed(0)}%</Text>
                    </View>
                  </View>
                </View>

                <View className={styles.fieldFooter}>
                  <Text className={styles.meta}>栽种 {field.plantDate} · 负责 {field.operator}</Text>
                  <View className={styles.actions}>
                    <Button
                      className={`${styles.actionBtn} ${styles.secondary}`}
                      onClick={() => Taro.showToast({ title: '记录剔除', icon: 'none' })}
                    >
                      剔除记录
                    </Button>
                    <Button
                      className={`${styles.actionBtn} ${styles.primary}`}
                      onClick={() => Taro.showToast({ title: '母子分离', icon: 'none' })}
                    >
                      母子分离
                    </Button>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};

export default FieldBulbPage;
