import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';

interface FeatureCardProps {
  icon: string;
  iconType?: 'primary' | 'agriculture' | 'gold' | 'info' | 'saffron';
  title: string;
  desc?: string;
  path?: string;
  onClick?: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  iconType = 'primary',
  title,
  desc,
  path,
  onClick
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (path) {
      console.log('[FeatureCard] Navigate to:', path);
      Taro.navigateTo({ url: path }).catch(err => {
        console.error('[FeatureCard] Navigate error:', err);
      });
    }
  };

  return (
    <View className={styles.featureCard} onClick={handleClick}>
      <View className={classnames(styles.iconBox, styles[iconType])}>
        <Text>{icon}</Text>
      </View>
      <Text className={styles.title}>{title}</Text>
      {desc && <Text className={styles.desc}>{desc}</Text>}
    </View>
  );
};

export default FeatureCard;
