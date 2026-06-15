export interface BulbGrade {
  id: string;
  grade: '特级' | '一级' | '二级' | '三级';
  minDiameter: number;
  maxDiameter: number;
  count: number;
  weight: number;
  date: string;
  operator: string;
}

export interface FlowerRoom {
  id: string;
  name: string;
  temperature: number;
  humidity: number;
  trays: number;
  totalBulbs: number;
  status: '催花期' | '现蕾期' | '开花期' | '采收期';
  startDate: string;
}

export interface TrayRecord {
  id: string;
  roomId: string;
  trayNo: string;
  bulbCount: number;
  grade: string;
  shelfDate: string;
  expectedFlowerDate: string;
}

export interface FieldBulb {
  id: string;
  fieldNo: string;
  area: number;
  bulbCount: number;
  motherBulbs: number;
  daughterBulbs: number;
  rottenBulbs: number;
  diseasedBulbs: number;
  plantDate: string;
  status: '生长期' | '休眠期' | '收获期';
  operator: string;
}

export interface PickRecord {
  id: string;
  date: string;
  workerId: string;
  workerName: string;
  flowerCount: number;
  roomId: string;
  startTime: string;
  endTime: string;
}

export interface PeelRecord {
  id: string;
  date: string;
  workerId: string;
  workerName: string;
  flowerCount: number;
  stigmaWeight: number;
  unitPrice: number;
  amount: number;
}

export interface DryingBatch {
  id: string;
  batchNo: string;
  wetWeight: number;
  dryWeight: number;
  dryingMethod: '阴干' | '烘干';
  temperature: number;
  duration: number;
  startDate: string;
  endDate: string;
  status: '处理中' | '已完成';
  operator: string;
}

export interface SaffronGrade {
  id: string;
  grade: '特级' | '一级';
  batchId: string;
  weight: number;
  date: string;
  inspector: string;
}

export interface RejuvenationTask {
  id: string;
  batchNo: string;
  bulbCount: number;
  startDate: string;
  stages: RejuvenationStage[];
  status: '处理中' | '已完成';
  currentStage: number;
}

export interface RejuvenationStage {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  status: '待处理' | '处理中' | '已完成';
}

export interface PieceWork {
  id: string;
  workerId: string;
  workerName: string;
  date: string;
  type: '采摘' | '剥丝' | '分级' | '其他';
  quantity: number;
  unit: string;
  unitPrice: number;
  amount: number;
  status: '待结算' | '已结算';
}

export interface SalesOrder {
  id: string;
  orderNo: string;
  customer: string;
  grade: '特级' | '一级';
  weight: number;
  unitPrice: number;
  totalAmount: number;
  orderDate: string;
  status: '待发货' | '已发货' | '已完成' | '已取消';
  paymentStatus: '待付款' | '已付款';
}

export interface StatItem {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down';
  trendValue?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  priority: '高' | '中' | '低';
  status: '待处理' | '进行中' | '已完成';
  deadline: string;
  assignee: string;
}
