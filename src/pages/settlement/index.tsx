import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import styles from './index.module.scss';
import { settlementStats, pieceWorks, salesOrders } from '@/data/mock';

const SettlementPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'piece' | 'order'>('piece');

  const pendingPiece = pieceWorks.filter(p => p.status === '待结算');
  const pendingAmount = pendingPiece.reduce((s, p) => s + p.amount, 0);
  const monthSales = salesOrders
    .filter(o => o.paymentStatus === '已付款' && o.status !== '已取消')
    .reduce((s, o) => s + o.totalAmount, 0);
  const monthOrders = salesOrders.filter(o => o.status !== '已取消').length;

  return (
    <ScrollView scrollY className={styles.settlementPage}>
      <PageHeader title="结算中心" subtitle="计件工资·销售结算" dateInfo={`待结算 ¥${pendingAmount.toLocaleString()} · 本月销售 ¥${monthSales.toLocaleString()}`} />

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>数据概览</Text>
        </View>
        <View className={styles.statsGrid}>
          {settlementStats.map((stat, i) => (
            <StatCard key={i} data={stat} />
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.tabs}>
          <View
            className={classnames(styles.tab, activeTab === 'piece' && styles.active)}
            onClick={() => setActiveTab('piece')}
          >
            采摘计件
          </View>
          <View
            className={classnames(styles.tab, activeTab === 'order' && styles.active)}
            onClick={() => setActiveTab('order')}
          >
            销售订单
          </View>
        </View>

        {activeTab === 'piece' ? (
          <>
            <View className={styles.summaryCard}>
              <Text className={styles.summaryTitle}>待结算工资合计</Text>
              <Text className={styles.summaryAmount}>¥{pendingAmount.toLocaleString()}</Text>
              <View className={styles.summaryDetails}>
                <View className={styles.detail}>
                  <Text className={styles.value}>{pendingPiece.length}</Text>
                  <Text className={styles.label}>待结算笔数</Text>
                </View>
                <View className={styles.detail}>
                  <Text className={styles.value}>{pieceWorks.filter(p => p.status === '已结算').length}</Text>
                  <Text className={styles.label}>已结算笔数</Text>
                </View>
                <View className={styles.detail}>
                  <Text className={styles.value}>¥{pieceWorks.filter(p => p.status === '已结算').reduce((s, p) => s + p.amount, 0).toLocaleString()}</Text>
                  <Text className={styles.label}>已结算金额</Text>
                </View>
              </View>
            </View>

            <View className={styles.pieceList}>
              {pieceWorks.map(piece => (
                <View key={piece.id} className={styles.pieceCard}>
                  <View className={styles.pieceHeader}>
                    <Text className={styles.worker}>👤 {piece.workerName}</Text>
                    <Text className={`${styles.status} ${styles[piece.status]}`}>{piece.status}</Text>
                  </View>
                  <View className={styles.pieceBody}>
                    <View className={styles.item}>
                      <Text className={styles.value}>{piece.type}</Text>
                      <Text className={styles.label}>工种</Text>
                    </View>
                    <View className={styles.item}>
                      <Text className={styles.value}>{piece.quantity}{piece.unit}</Text>
                      <Text className={styles.label}>工作量</Text>
                    </View>
                    <View className={styles.item}>
                      <Text className={styles.value}>¥{piece.unitPrice}</Text>
                      <Text className={styles.label}>单价</Text>
                    </View>
                  </View>
                  <View className={styles.pieceFooter}>
                    <Text className={styles.meta}>{piece.date} · {piece.workerId}</Text>
                    <Text className={styles.amount}>¥{piece.amount.toFixed(2)}</Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        ) : (
          <>
            <View className={styles.summaryCard}>
              <Text className={styles.summaryTitle}>本月销售总额</Text>
              <Text className={styles.summaryAmount}>¥{monthSales.toLocaleString()}</Text>
              <View className={styles.summaryDetails}>
                <View className={styles.detail}>
                  <Text className={styles.value}>{monthOrders}</Text>
                  <Text className={styles.label}>订单总数</Text>
                </View>
                <View className={styles.detail}>
                  <Text className={styles.value}>{salesOrders.filter(o => o.status === '待发货').length}</Text>
                  <Text className={styles.label}>待发货</Text>
                </View>
                <View className={styles.detail}>
                  <Text className={styles.value}>¥{salesOrders.filter(o => o.paymentStatus === '待付款').reduce((s, o) => s + o.totalAmount, 0).toLocaleString()}</Text>
                  <Text className={styles.label}>待收款</Text>
                </View>
              </View>
            </View>

            <View className={styles.orderList}>
              {salesOrders.map(order => (
                <View
                  key={order.id}
                  className={styles.orderCard}
                  onClick={() => Taro.navigateTo({ url: `/pages/sales-detail/index?id=${order.id}` })}
                >
                  <View className={styles.orderHeader}>
                    <Text className={styles.orderNo}>订单号：{order.orderNo}</Text>
                    <Text className={`${styles.status} ${styles[order.status]}`}>{order.status}</Text>
                  </View>
                  <View className={styles.orderBody}>
                    <View className={`${styles.gradeBadge} ${styles[order.grade]}`}>
                      {order.grade === '特级' ? '特' : '1'}
                    </View>
                    <View className={styles.orderInfo}>
                      <Text className={styles.customer}>{order.customer}</Text>
                      <Text className={styles.specs}>{order.grade}花丝 · {order.weight}g × ¥{order.unitPrice}/g</Text>
                      <Text className={styles.payment}>
                        付款状态：
                        <Text className={order.paymentStatus === '已付款' ? styles.paid : styles.unpaid}>
                          {order.paymentStatus}
                        </Text>
                      </Text>
                    </View>
                  </View>
                  <View className={styles.orderFooter}>
                    <Text className={styles.date}>下单时间：{order.orderDate}</Text>
                    <Text className={styles.amount}>¥{order.totalAmount.toLocaleString()}</Text>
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

export default SettlementPage;
