import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import PageHeader from '@/components/PageHeader';
import styles from './index.module.scss';
import { rejuvenationTasks } from '@/data/mock';

const statusMap = {
  '已完成': 'done',
  '处理中': 'progress',
  '待处理': 'pending'
};

const RejuvenationDetailPage: React.FC = () => {
  const router = useRouter();
  const initialId = router.params.id || rejuvenationTasks[0].id;
  const [selectedId, setSelectedId] = useState(initialId);

  const selectedTask = rejuvenationTasks.find(t => t.id === selectedId) || rejuvenationTasks[0];
  const completedStages = selectedTask.stages.filter(s => s.status === '已完成').length;
  const totalStages = selectedTask.stages.length;
  const progress = (completedStages / totalStages * 100).toFixed(0);

  return (
    <ScrollView scrollY className={styles.rejDetailPage}>
      <PageHeader
        title="复壮详情"
        subtitle="种球复壮全流程追踪"
        dateInfo={`${selectedTask.batchNo} · 进度 ${completedStages}/${totalStages}`}
      />

      <View className={styles.section}>
        <View className={styles.batchTabs}>
          {rejuvenationTasks.map(task => (
            <View
              key={task.id}
              className={classnames(styles.batchTab, selectedId === task.id && styles.active)}
              onClick={() => {
                console.log('[RejDetail] Switch batch:', task.batchNo);
                setSelectedId(task.id);
              }}
            >
              {task.batchNo}
            </View>
          ))}
        </View>

        <View className={styles.overviewCard}>
          <View className={styles.batchHeader}>
            <View>
              <Text className={styles.batchNo}>批次 {selectedTask.batchNo}</Text>
              <Text className={styles.startDate}>开始日期：{selectedTask.startDate}</Text>
            </View>
            <Text className={styles.status}>{selectedTask.status}</Text>
          </View>
          <View className={styles.overviewStats}>
            <View className={styles.statItem}>
              <Text className={styles.value}>{(selectedTask.bulbCount / 1000).toFixed(1)}k</Text>
              <Text className={styles.label}>种球数量</Text>
            </View>
            <View className={styles.statItem}>
              <Text className={styles.value}>{progress}%</Text>
              <Text className={styles.label}>整体进度</Text>
            </View>
            <View className={styles.statItem}>
              <Text className={styles.value}>{completedStages}/{totalStages}</Text>
              <Text className={styles.label}>已完成阶段</Text>
            </View>
          </View>
        </View>

        <View className={styles.stageTimeline}>
          <Text className={styles.timelineTitle}>
            <Text className={styles.icon}>📋</Text>
            复壮阶段进度
          </Text>
          <View className={styles.timeline}>
            {selectedTask.stages.map((stage, idx) => {
              const prevDone = idx > 0 ? selectedTask.stages[idx - 1].status === '已完成' : true;
              return (
                <View key={idx} className={styles.stageItem}>
                  <View className={classnames(styles.stageIndex, styles[statusMap[stage.status]])}>
                    {stage.status === '已完成' ? '✓' : idx + 1}
                  </View>
                  <View className={classnames(styles.timelineLine, prevDone && styles.done)} />
                  <View className={classnames(styles.stageContent, styles[statusMap[stage.status]])}>
                    <View className={styles.stageHeader}>
                      <Text className={styles.stageName}>阶段{idx + 1}：{stage.name}</Text>
                      <Text className={classnames(styles.statusTag, styles[statusMap[stage.status]])}>
                        {stage.status}
                      </Text>
                    </View>
                    <Text className={styles.stageDesc}>{stage.description}</Text>
                    <View className={styles.stageDate}>
                      <Text>开始：{stage.startDate || '--'}</Text>
                      <Text>完成：{stage.endDate || (stage.status === '待处理' ? '待开始' : '进行中')}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View className={styles.detailCard}>
          <Text className={styles.detailTitle}>批次详细信息</Text>
          <View className={styles.detailRows}>
            <View className={styles.detailRow}>
              <Text className={styles.rowLabel}>批次编号</Text>
              <Text className={`${styles.rowValue} ${styles.primary}`}>{selectedTask.batchNo}</Text>
            </View>
            <View className={styles.detailRow}>
              <Text className={styles.rowLabel}>种球数量</Text>
              <Text className={styles.rowValue}>{selectedTask.bulbCount.toLocaleString()} 颗</Text>
            </View>
            <View className={styles.detailRow}>
              <Text className={styles.rowLabel}>复壮状态</Text>
              <Text className={classnames(styles.rowValue, selectedTask.status === '已完成' ? styles.success : styles.warning)}>
                {selectedTask.status}
              </Text>
            </View>
            <View className={styles.detailRow}>
              <Text className={styles.rowLabel}>开始日期</Text>
              <Text className={styles.rowValue}>{selectedTask.startDate}</Text>
            </View>
            <View className={styles.detailRow}>
              <Text className={styles.rowLabel}>当前阶段</Text>
              <Text className={`${styles.rowValue} ${styles.primary}`}>
                {selectedTask.stages[selectedTask.currentStage - 1]?.name || '--'}
              </Text>
            </View>
            <View className={styles.detailRow}>
              <Text className={styles.rowLabel}>完成阶段数</Text>
              <Text className={styles.rowValue}>{completedStages} / {totalStages}</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default RejuvenationDetailPage;
