import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import FeatureCard from '@/components/FeatureCard';
import styles from './index.module.scss';
import { plantingStats, flowerRooms, fieldBulbs } from '@/data/mock';

const PlantingPage: React.FC = () => {
  const features = [
    { icon: '🔍', iconType: 'primary' as const, title: '种球分级', desc: '大小分级筛选', path: '/pages/bulb-grading/index' },
    { icon: '🌸', iconType: 'saffron' as const, title: '室内开花', desc: '上架温湿管控', path: '/pages/indoor-flowering/index' },
    { icon: '🌱', iconType: 'agriculture' as const, title: '大田球茎', desc: '种植复壮管理', path: '/pages/field-bulb/index' },
  ];

  return (
    <ScrollView scrollY className={styles.plantingPage}>
      <PageHeader title="种植管理" subtitle="全流程管控" dateInfo="种球 → 上架 → 开花 → 大田复壮" />

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>数据概览</Text>
        </View>
        <View className={styles.statsGrid}>
          {plantingStats.map((stat, i) => (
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
          <Text className={styles.title}>开花室状态</Text>
          <Text className={styles.more} onClick={() => Taro.navigateTo({ url: '/pages/indoor-flowering/index' })}>详情 ›</Text>
        </View>
        <View className={styles.roomList}>
          {flowerRooms.map(room => (
            <View key={room.id} className={styles.roomCard} onClick={() => Taro.navigateTo({ url: '/pages/indoor-flowering/index' })}>
              <View className={styles.roomHeader}>
                <Text className={styles.roomName}>{room.name}</Text>
                <Text className={`${styles.status} ${styles[room.status]}`}>{room.status}</Text>
              </View>
              <View className={styles.envGrid}>
                <View className={styles.envItem}>
                  <Text className={styles.envValue}>{room.temperature}°C</Text>
                  <Text className={styles.envLabel}>温度</Text>
                </View>
                <View className={styles.envItem}>
                  <Text className={styles.envValue}>{room.humidity}%</Text>
                  <Text className={styles.envLabel}>湿度</Text>
                </View>
                <View className={styles.envItem}>
                  <Text className={styles.envValue}>{room.trays}</Text>
                  <Text className={styles.envLabel}>托盘数</Text>
                </View>
              </View>
              <View className={styles.roomInfo}>
                <Text>种球: {room.totalBulbs.toLocaleString()}颗</Text>
                <Text>上架: {room.startDate}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>大田种植</Text>
          <Text className={styles.more} onClick={() => Taro.navigateTo({ url: '/pages/field-bulb/index' })}>详情 ›</Text>
        </View>
        <View className={styles.fieldList}>
          {fieldBulbs.slice(0, 3).map(field => (
            <View key={field.id} className={styles.fieldCard} onClick={() => Taro.navigateTo({ url: '/pages/field-bulb/index' })}>
              <View className={styles.fieldHeader}>
                <Text className={styles.fieldName}>{field.fieldNo}</Text>
                <Text className={`${styles.status} ${styles[field.status]}`}>{field.status}</Text>
              </View>
              <View className={styles.statsRow}>
                <View className={styles.statItem}>
                  <Text className={styles.value}>{field.area}</Text>
                  <Text className={styles.label}>面积(亩)</Text>
                </View>
                <View className={styles.statItem}>
                  <Text className={styles.value}>{(field.motherBulbs / 1000).toFixed(1)}k</Text>
                  <Text className={styles.label}>母球</Text>
                </View>
                <View className={styles.statItem}>
                  <Text className={styles.value}>{(field.daughterBulbs / 1000).toFixed(1)}k</Text>
                  <Text className={styles.label}>子球</Text>
                </View>
                <View className={`${styles.statItem} ${styles.danger}`}>
                  <Text className={styles.value}>{field.rottenBulbs + field.diseasedBulbs}</Text>
                  <Text className={styles.label}>损耗</Text>
                </View>
              </View>
              <View className={styles.fieldFooter}>
                <Text>栽种: {field.plantDate}</Text>
                <Text>负责: {field.operator}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default PlantingPage;
