import React, { useState } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import PageHeader from '@/components/PageHeader';
import styles from './index.module.scss';
import { salesOrders } from '@/data/mock';

const tabFilters = ['全部', '待发货', '已发货', '已完成', '已取消'] as const;
type TabFilter = typeof tabFilters[number];

const SalesDetailPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabFilter>('全部');

  const monthTotal = salesOrders
    .filter(o => o.status !== '已取消' && o.paymentStatus === '已付款')
    .reduce((s, o) => s + o.totalAmount, 0);
  const totalOrders = salesOrders.filter(o => o.status !== '已取消').length;
  const pendingShip = salesOrders.filter(o => o.status === '待发货').length;
  const pendingPay = salesOrders.filter(o => o.paymentStatus === '待付款').length;
  const premiumSales = salesOrders.filter(o => o.grade === '特级' && o.status !== '已取消').reduce((s, o) => s + o.totalAmount, 0);
  const firstSales = salesOrders.filter(o => o.grade === '一级' && o.status !== '已取消').reduce((s, o) => s + o.totalAmount, 0);

  const filteredOrders = activeTab === '全部'
    ? salesOrders
    : salesOrders.filter(o => o.status === activeTab);

  const dailyData = [
    { day: '11', amount: 27200 },
    { day: '12', amount: 4400 },
    { day: '13', amount: 27200 },
    { day: '14', amount: 63300 },
    { day: '15', amount: 108400 },
    { day: '16', amount: 54400 },
  ];
  const maxDaily = Math.max(...dailyData.map(d => d.amount));

  const handleCopy = (text: string) => {
    console.log('[Sales] Copy order no:', text);
    Taro.setClipboardData({ data: text }).catch(err => console.error(err));
  };

  return (
    <ScrollView scrollY className={styles.salesPage}>
      <PageHeader
        title="销售详情"
        subtitle="订单管理与销售统计"
        dateInfo={`本月销售 ¥${monthTotal.toLocaleString()}`}
      />

      <View className={styles.section}>
        <View className={styles.summaryCard}>
          <Text className={styles.summaryLabel}>本月销售额</Text>
          <Text className={styles.summaryAmount}>¥{monthTotal.toLocaleString()}</Text>
          <View className={styles.summaryGrid}>
            <View className={styles.item}>
              <Text className={styles.value}>{totalOrders}</Text>
              <Text className={styles.label}>总订单</Text>
            </View>
            <View className={styles.item}>
              <Text className={styles.value}>{pendingShip}</Text>
              <Text className={styles.label}>待发货</Text>
            </View>
            <View className={styles.item}>
              <Text className={styles.value}>¥{(premiumSales / 1000).toFixed(1)}k</Text>
              <Text className={styles.label}>特级</Text>
            </View>
            <View className={styles.item}>
              <Text className={styles.value}>¥{(firstSales / 1000).toFixed(1)}k</Text>
              <Text className={styles.label}>一级</Text>
            </View>
          </View>
        </View>

        <View className={styles.tabs}>
          {tabFilters.map(tab => (
            <View
              key={tab}
              className={classnames(styles.tab, activeTab === tab && styles.active)}
              onClick={() => {
                console.log('[Sales] Switch tab:', tab);
                setActiveTab(tab);
              }}
            >
              {tab}
            </View>
          ))}
        </View>

        <View className={styles.orderList}>
          {filteredOrders.map(order => (
            <View key={order.id} className={styles.orderCard}>
              <View className={styles.orderHeader}>
                <View className={styles.orderLeft}>
                  <Text className={styles.orderNo}>订单号：{order.orderNo}</Text>
                  <Text className={styles.copyBtn} onClick={() => handleCopy(order.orderNo)}>复制</Text>
                </View>
                <Text className={`${styles.status} ${styles[order.status]}`}>{order.status}</Text>
              </View>

              <View className={styles.orderBody}>
                <View className={`${styles.gradeBadge} ${styles[order.grade]}`}>
                  <Text className={styles.gbMain}>{order.grade === '特级' ? '特' : '1'}</Text>
                  <Text className={styles.gbSub}>GRADE</Text>
                </View>
                <View className={styles.orderInfo}>
                  <Text className={styles.customer}>🏢 {order.customer}</Text>
                  <Text className={styles.specs}>
                    {order.grade}藏红花花丝 · {order.weight}g
                  </Text>
                  <Text className={styles.priceRow}>
                    单价：<Text className={styles.unitPrice}>¥{order.unitPrice}/g</Text>
                  </Text>
                </View>
              </View>

              <View className={styles.paymentRow}>
                <Text className={styles.paymentLabel}>
                  <Text className={styles.icon}>💳</Text>
                  付款状态
                </Text>
                <Text className={classnames(styles.paymentStatus, styles[order.paymentStatus])}>
                  {order.paymentStatus}
                  {order.paymentStatus === '待付款' && pendingPay > 0 ? ` (¥${pendingPay.toLocaleString()})` : ''}
                </Text>
              </View>

              <View className={styles.orderFooter}>
                <Text className={styles.footerLeft}>下单：{order.orderDate}</Text>
                <Text className={styles.totalAmount}>
                  <Text className={styles.currency}>¥</Text>
                  {order.totalAmount.toLocaleString()}
                </Text>
              </View>

              {order.status !== '已取消' && (
                <View className={styles.actionBar}>
                  {order.status === '待发货' && (
                    <Button
                      className={`${styles.actionBtn} ${styles.primary}`}
                      onClick={() => Taro.showToast({ title: '确认发货', icon: 'success' })}
                    >
                      立即发货
                    </Button>
                  )}
                  {order.status === '已发货' && (
                    <Button
                      className={`${styles.actionBtn} ${styles.primary}`}
                      onClick={() => Taro.showToast({ title: '确认收货', icon: 'success' })}
                    >
                      确认收货
                    </Button>
                  )}
                  {order.status === '待发货' && order.paymentStatus === '待付款' && (
                    <Button
                      className={`${styles.actionBtn} ${styles.secondary}`}
                      onClick={() => Taro.showToast({ title: '催款提醒', icon: 'none' })}
                    >
                      催款
                    </Button>
                  )}
                  {order.status === '已完成' && (
                    <Button
                      className={`${styles.actionBtn} ${styles.ghost}`}
                      onClick={() => Taro.showToast({ title: '查看发票', icon: 'none' })}
                    >
                      查看发票
                    </Button>
                  )}
                  <Button
                    className={`${styles.actionBtn} ${styles.ghost}`}
                    onClick={() => Taro.showToast({ title: '查看详情', icon: 'none' })}
                  >
                    订单详情
                  </Button>
                </View>
              )}
            </View>
          ))}
        </View>

        <View className={styles.salesChart}>
          <Text className={styles.chartTitle}>📈 近6日销售额</Text>
          <View className={styles.dayBars}>
            {dailyData.map(d => (
              <View key={d.day} className={styles.dayBar}>
                <Text className={styles.barValue}>¥{(d.amount / 1000).toFixed(1)}k</Text>
                <View
                  className={styles.barFill}
                  style={{ height: `${(d.amount / maxDaily * 100)}%` }}
                />
                <Text className={styles.barLabel}>6/{d.day}</Text>
              </View>
            ))}
          </View>
          <View className={styles.chartLegend}>
            <View className={styles.legendItem}>
              <View className={styles.dot} />
              <Text>特级销售额 ¥{(premiumSales / 1000).toFixed(1)}k</Text>
            </View>
            <View className={styles.legendItem}>
              <View className={styles.dot} style={{ background: '#FAAD14' }} />
              <Text>一级销售额 ¥{(firstSales / 1000).toFixed(1)}k</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default SalesDetailPage;
