import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import PageHeader from '@/components/PageHeader';
import styles from './index.module.scss';
import { salesOrders } from '@/data/mock';

const statusTabs = ['全部', '待发货', '已发货', '已完成', '已取消'] as const;
type StatusTab = typeof statusTabs[number];
type GradeFilter = 'all' | '特级' | '一级';
type PayFilter = 'all' | '已付款' | '待付款';

const orderSteps = [
  { key: '下单', label: '下单成功' },
  { key: '付款', label: '付款完成' },
  { key: '发货', label: '已发货' },
  { key: '完成', label: '订单完成' },
];

const SalesDetailPage: React.FC = () => {
  const router = useRouter();
  const mode = router.params.mode || 'list';
  const orderId = router.params.id || '';

  const [statusTab, setStatusTab] = useState<StatusTab>('全部');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [payFilter, setPayFilter] = useState<PayFilter>('all');

  const singleOrder = useMemo(() => {
    if (mode === 'single' && orderId) {
      return salesOrders.find(o => o.id === orderId) || salesOrders[0];
    }
    return null;
  }, [mode, orderId]);

  const validOrders = salesOrders.filter(o => o.status !== '已取消');
  const receivedAmount = validOrders.filter(o => o.paymentStatus === '已付款').reduce((s, o) => s + o.totalAmount, 0);
  const unpaidAmount = validOrders.filter(o => o.paymentStatus === '待付款').reduce((s, o) => s + o.totalAmount, 0);
  const shippingAmount = validOrders.filter(o => o.status === '已发货').reduce((s, o) => s + o.totalAmount, 0);

  const monthTotal = receivedAmount;

  const filteredOrders = useMemo(() => {
    let list = salesOrders;
    if (statusTab !== '全部') {
      list = list.filter(o => o.status === statusTab);
    }
    if (gradeFilter !== 'all') {
      list = list.filter(o => o.grade === gradeFilter);
    }
    if (payFilter !== 'all') {
      list = list.filter(o => o.paymentStatus === payFilter);
    }
    return list;
  }, [statusTab, gradeFilter, payFilter]);

  const getStepIndex = (order: typeof salesOrders[0]) => {
    if (order.status === '已取消') return 0;
    if (order.status === '待发货' && order.paymentStatus === '待付款') return 0;
    if (order.status === '待发货' && order.paymentStatus === '已付款') return 1;
    if (order.status === '已发货') return 2;
    if (order.status === '已完成') return 3;
    return 0;
  };

  const handleCopy = (text: string) => {
    console.log('[Sales] Copy order no:', text);
    Taro.setClipboardData({ data: text }).catch(err => console.error(err));
  };

  const handleBack = () => {
    console.log('[Sales] Back to list');
    Taro.switchTab({ url: '/pages/settlement/index' }).catch(() => {
      Taro.navigateBack({ delta: 1 }).catch(() => {
        Taro.switchTab({ url: '/pages/settlement/index' });
      });
    });
  };

  if (singleOrder) {
    const stepIndex = getStepIndex(singleOrder);

    return (
      <ScrollView scrollY className={classnames(styles.salesPage, styles.singleMode)}>
        <PageHeader
          title="订单详情"
          subtitle="单笔订单结算进度"
          dateInfo={singleOrder.orderNo}
        />

        <View className={styles.section}>
          <View className={styles.backBtn} onClick={handleBack}>
            ← 返回列表
          </View>

          <View className={styles.singleOrderCard}>
            <View className={styles.orderTop}>
              <View className={styles.orderNoWrap}>
                <Text className={styles.orderNo}>{singleOrder.orderNo}</Text>
                <Text className={styles.orderDate}>下单时间：{singleOrder.orderDate}</Text>
              </View>
              <Text className={classnames(styles.statusBadge, styles[singleOrder.status])}>
                {singleOrder.status}
              </Text>
            </View>

            <View className={styles.customerSection}>
              <View className={styles.customerIcon}>🏢</View>
              <View className={styles.customerInfo}>
                <Text className={styles.customerName}>{singleOrder.customer}</Text>
                <Text className={styles.customerTag}>合作客户</Text>
              </View>
            </View>

            <View className={styles.productSection}>
              <View className={styles.productRow}>
                <View className={classnames(styles.gradeBadge, styles[singleOrder.grade])}>
                  <Text className={styles.gbMain}>{singleOrder.grade === '特级' ? '特' : '1'}</Text>
                  <Text className={styles.gbSub}>GRADE</Text>
                </View>
                <View className={styles.productInfo}>
                  <Text className={styles.productName}>藏红花花丝（{singleOrder.grade}）</Text>
                  <View className={styles.productSpecs}>
                    <Text className={styles.specItem}>
                      规格：<Text className={styles.specValue}>{singleOrder.weight}g</Text>
                    </Text>
                    <Text className={styles.specItem}>
                      单价：<Text className={styles.specValue}>¥{singleOrder.unitPrice}/g</Text>
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View className={styles.progressSection}>
              <Text className={styles.sectionTitle}>📌 订单结算进度</Text>
              <View className={styles.steps}>
                {orderSteps.map((step, idx) => {
                  const isDone = idx < stepIndex;
                  const isCurrent = idx === stepIndex && singleOrder.status !== '已取消';
                  return (
                    <View key={step.key} className={styles.step}>
                      <View
                        className={classnames(
                          styles.stepDot,
                          isDone && styles.done,
                          isCurrent && styles.current
                        )}
                      >
                        {isDone ? '✓' : idx + 1}
                      </View>
                      <Text className={classnames(styles.stepName, (isDone || isCurrent) && styles.active)}>
                        {step.label}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>

            <View className={styles.infoSection}>
              <View className={styles.infoRow}>
                <Text className={styles.infoLabel}>付款状态</Text>
                <Text className={classnames(
                  styles.infoValue,
                  singleOrder.paymentStatus === '已付款' ? styles.success : styles.warning
                )}>
                  {singleOrder.paymentStatus}
                </Text>
              </View>
              <View className={styles.infoRow}>
                <Text className={styles.infoLabel}>花丝等级</Text>
                <Text className={classnames(styles.infoValue, styles.primary)}>
                  {singleOrder.grade}
                </Text>
              </View>
              <View className={styles.infoRow}>
                <Text className={styles.infoLabel}>购买数量</Text>
                <Text className={styles.infoValue}>{singleOrder.weight} g</Text>
              </View>
              <View className={styles.infoRow}>
                <Text className={styles.infoLabel}>订单单价</Text>
                <Text className={styles.infoValue}>¥{singleOrder.unitPrice} / g</Text>
              </View>
              <View className={styles.infoRow}>
                <Text className={styles.infoLabel}>订单状态</Text>
                <Text className={classnames(styles.infoValue, styles.primary)}>
                  {singleOrder.status}
                </Text>
              </View>
            </View>

            <View className={styles.amountSection}>
              <Text className={styles.amountLabel}>订单金额</Text>
              <View className={styles.amountValue}>
                <Text className={styles.currency}>¥</Text>
                {singleOrder.totalAmount.toLocaleString()}
              </View>
            </View>
          </View>
        </View>

        <View className={styles.singleBottomBar}>
          {singleOrder.status === '待发货' && singleOrder.paymentStatus === '待付款' && (
            <Button
              className={classnames(styles.btn, styles.warning)}
              onClick={() => Taro.showToast({ title: '已发送催款提醒', icon: 'success' })}
            >
              💰 催款
            </Button>
          )}
          {singleOrder.status === '待发货' && singleOrder.paymentStatus === '已付款' && (
            <Button
              className={classnames(styles.btn, styles.primary)}
              onClick={() => Taro.showToast({ title: '已确认发货', icon: 'success' })}
            >
              📦 立即发货
            </Button>
          )}
          {singleOrder.status === '已发货' && (
            <Button
              className={classnames(styles.btn, styles.primary)}
              onClick={() => Taro.showToast({ title: '已确认收货', icon: 'success' })}
            >
              ✅ 确认收货
            </Button>
          )}
          {singleOrder.status === '已完成' && (
            <Button
              className={classnames(styles.btn, styles.secondary)}
              onClick={() => Taro.showToast({ title: '查看发票', icon: 'none' })}
            >
              🧾 查看发票
            </Button>
          )}
          <Button
            className={classnames(styles.btn, styles.ghost)}
            onClick={() => handleCopy(singleOrder.orderNo)}
          >
            📋 复制单号
          </Button>
        </View>
      </ScrollView>
    );
  }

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
              <Text className={styles.value}>{validOrders.length}</Text>
              <Text className={styles.label}>有效订单</Text>
            </View>
            <View className={styles.item}>
              <Text className={styles.value}>{salesOrders.filter(o => o.status === '待发货').length}</Text>
              <Text className={styles.label}>待发货</Text>
            </View>
            <View className={styles.item}>
              <Text className={styles.value}>
                ¥{salesOrders.filter(o => o.grade === '特级' && o.status !== '已取消').reduce((s, o) => s + o.totalAmount, 0) / 1000}k
              </Text>
              <Text className={styles.label}>特级销售</Text>
            </View>
            <View className={styles.item}>
              <Text className={styles.value}>
                ¥{salesOrders.filter(o => o.grade === '一级' && o.status !== '已取消').reduce((s, o) => s + o.totalAmount, 0) / 1000}k
              </Text>
              <Text className={styles.label}>一级销售</Text>
            </View>
          </View>
        </View>

        <View className={styles.amountBreakdown}>
          <View className={styles.breakItem}>
            <Text className={classnames(styles.breakValue, styles.received)}>
              ¥{receivedAmount.toLocaleString()}
            </Text>
            <Text className={styles.breakLabel}>✅ 已收款</Text>
          </View>
          <View className={styles.breakItem}>
            <Text className={classnames(styles.breakValue, styles.unpaid)}>
              ¥{unpaidAmount.toLocaleString()}
            </Text>
            <Text className={styles.breakLabel}>⏳ 待付款</Text>
          </View>
          <View className={styles.breakItem}>
            <Text className={classnames(styles.breakValue, styles.shipping)}>
              ¥{shippingAmount.toLocaleString()}
            </Text>
            <Text className={styles.breakLabel}>🚚 已发货</Text>
          </View>
        </View>

        <View className={styles.filterBar}>
          <View className={styles.filterGroup}>
            <Text className={styles.groupLabel}>等级：</Text>
            {(['all', '特级', '一级'] as GradeFilter[]).map(g => (
              <View
                key={g}
                className={classnames(
                  styles.filterChip,
                  gradeFilter === g && styles.active,
                  g === '特级' && gradeFilter === g && styles.premium,
                  g === '一级' && gradeFilter === g && styles.first
                )}
                onClick={() => {
                  console.log('[Sales] Filter grade:', g);
                  setGradeFilter(g);
                }}
              >
                {g === 'all' ? '全部等级' : g}
              </View>
            ))}
          </View>
          <View className={styles.filterGroup}>
            <Text className={styles.groupLabel}>付款：</Text>
            {(['all', '已付款', '待付款'] as PayFilter[]).map(p => (
              <View
                key={p}
                className={classnames(
                  styles.filterChip,
                  payFilter === p && styles.active,
                  p === '已付款' && payFilter === p && styles.paid,
                  p === '待付款' && payFilter === p && styles.unpaid
                )}
                onClick={() => {
                  console.log('[Sales] Filter payment:', p);
                  setPayFilter(p);
                }}
              >
                {p === 'all' ? '全部' : p}
              </View>
            ))}
          </View>
        </View>

        <View className={styles.tabs}>
          {statusTabs.map(tab => (
            <View
              key={tab}
              className={classnames(styles.tab, statusTab === tab && styles.active)}
              onClick={() => {
                console.log('[Sales] Switch tab:', tab);
                setStatusTab(tab);
              }}
            >
              {tab}
            </View>
          ))}
        </View>

        <View className={styles.orderList}>
          {filteredOrders.length > 0 ? (
            filteredOrders.map(order => (
              <View
                key={order.id}
                className={styles.orderCard}
                onClick={() => {
                  console.log('[Sales] Open order:', order.orderNo);
                  Taro.navigateTo({ url: `/pages/sales-detail/index?mode=single&id=${order.id}` });
                }}
              >
                <View className={styles.orderHeader}>
                  <View className={styles.orderLeft}>
                    <Text className={styles.orderNo}>订单号：{order.orderNo}</Text>
                    <Text className={styles.copyBtn} onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(order.orderNo);
                    }}>复制</Text>
                  </View>
                  <Text className={classnames(styles.status, styles[order.status])}>{order.status}</Text>
                </View>

                <View className={styles.orderBody}>
                  <View className={classnames(styles.gradeBadge, styles[order.grade])}>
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
                    {order.status === '待发货' && order.paymentStatus === '已付款' && (
                      <Button
                        className={classnames(styles.actionBtn, styles.primary)}
                        onClick={(e) => {
                          e.stopPropagation();
                          Taro.showToast({ title: '确认发货', icon: 'success' });
                        }}
                      >
                        立即发货
                      </Button>
                    )}
                    {order.status === '待发货' && order.paymentStatus === '待付款' && (
                      <Button
                        className={classnames(styles.actionBtn, styles.secondary)}
                        onClick={(e) => {
                          e.stopPropagation();
                          Taro.showToast({ title: '催款提醒', icon: 'none' });
                        }}
                      >
                        催款
                      </Button>
                    )}
                    {order.status === '已发货' && (
                      <Button
                        className={classnames(styles.actionBtn, styles.primary)}
                        onClick={(e) => {
                          e.stopPropagation();
                          Taro.showToast({ title: '确认收货', icon: 'success' });
                        }}
                      >
                        确认收货
                      </Button>
                    )}
                    {order.status === '已完成' && (
                      <Button
                        className={classnames(styles.actionBtn, styles.ghost)}
                        onClick={(e) => {
                          e.stopPropagation();
                          Taro.showToast({ title: '查看发票', icon: 'none' });
                        }}
                      >
                        查看发票
                      </Button>
                    )}
                    <Button
                      className={classnames(styles.actionBtn, styles.ghost)}
                      onClick={(e) => {
                        e.stopPropagation();
                        Taro.navigateTo({ url: `/pages/sales-detail/index?mode=single&id=${order.id}` });
                      }}
                    >
                      订单详情
                    </Button>
                  </View>
                )}
              </View>
            ))
          ) : (
            <View style={{ textAlign: 'center', padding: 64, color: '#86909C' }}>
              <Text>暂无符合条件的订单</Text>
            </View>
          )}
        </View>

        <View className={styles.salesChart}>
          <Text className={styles.chartTitle}>📈 近6日销售额</Text>
          <View className={styles.dayBars}>
            {[
              { day: '11', amount: 27200 },
              { day: '12', amount: 4400 },
              { day: '13', amount: 27200 },
              { day: '14', amount: 63300 },
              { day: '15', amount: 108400 },
              { day: '16', amount: 54400 },
            ].map(d => {
              const max = 108400;
              return (
                <View key={d.day} className={styles.dayBar}>
                  <Text className={styles.barValue}>¥{(d.amount / 1000).toFixed(1)}k</Text>
                  <View
                    className={styles.barFill}
                    style={{ height: `${(d.amount / max * 100)}%` }}
                  />
                  <Text className={styles.barLabel}>6/{d.day}</Text>
                </View>
              );
            })}
          </View>
          <View className={styles.chartLegend}>
            <View className={styles.legendItem}>
              <View className={styles.dot} />
              <Text>特级销售额 ¥{(
                salesOrders.filter(o => o.grade === '特级' && o.status !== '已取消')
                  .reduce((s, o) => s + o.totalAmount, 0) / 1000
              ).toFixed(1)}k</Text>
            </View>
            <View className={styles.legendItem}>
              <View className={styles.dot} style={{ background: '#FAAD14' }} />
              <Text>一级销售额 ¥{(
                salesOrders.filter(o => o.grade === '一级' && o.status !== '已取消')
                  .reduce((s, o) => s + o.totalAmount, 0) / 1000
              ).toFixed(1)}k</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default SalesDetailPage;
