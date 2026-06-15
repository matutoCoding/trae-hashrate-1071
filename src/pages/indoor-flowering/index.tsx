import React, { useState } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import PageHeader from '@/components/PageHeader';
import styles from './index.module.scss';
import { flowerRooms, trayRecords } from '@/data/mock';

const IndoorFloweringPage: React.FC = () => {
  const [selectedRoom, setSelectedRoom] = useState(flowerRooms[0]);
  const [temperature, setTemperature] = useState(selectedRoom.temperature);
  const [humidity, setHumidity] = useState(selectedRoom.humidity);

  const handleRoomSelect = (room: typeof flowerRooms[0]) => {
    console.log('[IndoorFlowering] Select room:', room.name);
    setSelectedRoom(room);
    setTemperature(room.temperature);
    setHumidity(room.humidity);
  };

  const adjustTemp = (delta: number) => {
    setTemperature(t => Math.max(10, Math.min(25, +(t + delta).toFixed(1))));
  };

  const adjustHumidity = (delta: number) => {
    setHumidity(h => Math.max(50, Math.min(90, h + delta)));
  };

  const totalTrays = flowerRooms.reduce((s, r) => s + r.trays, 0);
  const totalBulbs = flowerRooms.reduce((s, r) => s + r.totalBulbs, 0);
  const roomTrayList = trayRecords.filter(t => t.roomId === selectedRoom.id);

  return (
    <ScrollView scrollY className={styles.floweringPage}>
      <PageHeader
        title="室内开花"
        subtitle="上架摆盘 · 温湿调控"
        dateInfo={`${flowerRooms.length}间开花室 · ${totalTrays}盘 · ${(totalBulbs / 10000).toFixed(1)}万颗种球`}
      />

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>开花室列表</Text>
        </View>
        <View className={styles.roomGrid}>
          {flowerRooms.map(room => (
            <View
              key={room.id}
              className={styles.roomCard}
              onClick={() => handleRoomSelect(room)}
              style={selectedRoom.id === room.id ? { border: '2rpx solid #8B2252' } : {}}
            >
              <View className={styles.roomHeader}>
                <Text className={styles.roomName}>{room.name}</Text>
                <Text className={`${styles.status} ${styles[room.status]}`}>{room.status}</Text>
              </View>
              <View className={styles.envDisplay}>
                <View className={styles.envItem}>
                  <Text className={styles.envIcon}>🌡️</Text>
                  <Text className={styles.envValue}>{room.temperature}°</Text>
                  <Text className={styles.envLabel}>温度</Text>
                </View>
                <View className={styles.envItem}>
                  <Text className={styles.envIcon}>💧</Text>
                  <Text className={styles.envValue}>{room.humidity}%</Text>
                  <Text className={styles.envLabel}>湿度</Text>
                </View>
              </View>
              <View className={styles.roomMeta}>
                <Text>{room.trays}盘</Text>
                <Text>{(room.totalBulbs / 1000).toFixed(0)}k颗</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>环境调控</Text>
        </View>
        <View className={styles.envPanel}>
          <View className={styles.panelTitle}>
            <Text>{selectedRoom.name} 环境控制</Text>
            <Text className={styles.roomTag}>{selectedRoom.status}</Text>
          </View>

          <View className={styles.controlSection}>
            <View className={styles.controlHeader}>
              <Text className={styles.controlLabel}>🌡️ 温度控制</Text>
              <Text className={styles.controlValue}>{temperature}°C</Text>
            </View>
            <View className={styles.sliderWrap}>
              <View className={styles.slider}>
                <View className={styles.sliderFill} style={{ width: `${((temperature - 10) / 15) * 100}%` }} />
                <View className={styles.sliderThumb} style={{ left: `${((temperature - 10) / 15) * 100}%` }} />
              </View>
              <View className={styles.controls}>
                <Button className={styles.ctrlBtn} onClick={() => adjustTemp(-0.5)}>-</Button>
                <Button className={styles.ctrlBtn} onClick={() => adjustTemp(0.5)}>+</Button>
              </View>
            </View>
            <View className={styles.presetBtns}>
              {[
                { label: '催花', temp: 15, active: temperature === 15 },
                { label: '现蕾', temp: 16, active: temperature === 16 },
                { label: '开花', temp: 18, active: temperature === 18 },
                { label: '采收', temp: 17, active: temperature === 17 },
              ].map(p => (
                <Button
                  key={p.label}
                  className={classnames(styles.presetBtn, p.active && styles.active)}
                  onClick={() => setTemperature(p.temp)}
                >
                  {p.label}
                </Button>
              ))}
            </View>
          </View>

          <View className={styles.controlSection}>
            <View className={styles.controlHeader}>
              <Text className={styles.controlLabel}>💧 湿度控制</Text>
              <Text className={styles.controlValue}>{humidity}%</Text>
            </View>
            <View className={styles.sliderWrap}>
              <View className={styles.slider}>
                <View className={styles.sliderFill} style={{ width: `${((humidity - 50) / 40) * 100}%` }} />
                <View className={styles.sliderThumb} style={{ left: `${((humidity - 50) / 40) * 100}%` }} />
              </View>
              <View className={styles.controls}>
                <Button className={styles.ctrlBtn} onClick={() => adjustHumidity(-2)}>-</Button>
                <Button className={styles.ctrlBtn} onClick={() => adjustHumidity(2)}>+</Button>
              </View>
            </View>
            <View className={styles.presetBtns}>
              {[
                { label: '低湿', hum: 65, active: humidity === 65 },
                { label: '标准', hum: 72, active: humidity === 72 },
                { label: '中湿', hum: 75, active: humidity === 75 },
                { label: '高湿', hum: 80, active: humidity === 80 },
              ].map(p => (
                <Button
                  key={p.label}
                  className={classnames(styles.presetBtn, p.active && styles.active)}
                  onClick={() => setHumidity(p.hum)}
                >
                  {p.label}
                </Button>
              ))}
            </View>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>托盘上架记录</Text>
          <Text className={styles.more}>共 {roomTrayList.length} 盘</Text>
        </View>
        <View className={styles.trayList}>
          {roomTrayList.map(tray => (
            <View key={tray.id} className={styles.trayCard}>
              <View className={styles.trayInfo}>
                <Text className={styles.trayNo}>📦 {tray.trayNo}</Text>
                <Text className={styles.trayMeta}>
                  {tray.grade}种球 · 上架 {tray.shelfDate} · 预计开花 {tray.expectedFlowerDate}
                </Text>
              </View>
              <View className={styles.trayStats}>
                <Text className={styles.statValue}>{tray.bulbCount}</Text>
                <Text className={styles.statLabel}>颗/盘</Text>
              </View>
            </View>
          ))}
          {roomTrayList.length === 0 && (
            <View style={{ textAlign: 'center', padding: 64, color: '#86909C' }}>
              <Text>暂无托盘记录</Text>
            </View>
          )}
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default IndoorFloweringPage;
