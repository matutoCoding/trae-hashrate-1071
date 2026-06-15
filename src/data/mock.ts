import type {
  BulbGrade, FlowerRoom, TrayRecord, FieldBulb,
  PickRecord, PeelRecord, DryingBatch, SaffronGrade,
  RejuvenationTask, PieceWork, SalesOrder, TaskItem, StatItem
} from '@/types/saffron';

export const bulbGrades: BulbGrade[] = [
  { id: '1', grade: '特级', minDiameter: 30, maxDiameter: 100, count: 12500, weight: 850, date: '2026-06-10', operator: '张师傅' },
  { id: '2', grade: '一级', minDiameter: 25, maxDiameter: 30, count: 28600, weight: 1520, date: '2026-06-10', operator: '张师傅' },
  { id: '3', grade: '二级', minDiameter: 20, maxDiameter: 25, count: 45200, weight: 1890, date: '2026-06-11', operator: '李师傅' },
  { id: '4', grade: '三级', minDiameter: 15, maxDiameter: 20, count: 62100, weight: 2100, date: '2026-06-11', operator: '李师傅' },
  { id: '5', grade: '特级', minDiameter: 30, maxDiameter: 100, count: 8800, weight: 620, date: '2026-06-12', operator: '王师傅' },
  { id: '6', grade: '一级', minDiameter: 25, maxDiameter: 30, count: 21300, weight: 1180, date: '2026-06-12', operator: '王师傅' },
  { id: '7', grade: '二级', minDiameter: 20, maxDiameter: 25, count: 38900, weight: 1650, date: '2026-06-13', operator: '张师傅' },
  { id: '8', grade: '三级', minDiameter: 15, maxDiameter: 20, count: 55600, weight: 1920, date: '2026-06-13', operator: '张师傅' },
];

export const flowerRooms: FlowerRoom[] = [
  { id: '1', name: 'A1号开花室', temperature: 17.5, humidity: 75, trays: 120, totalBulbs: 72000, status: '开花期', startDate: '2026-05-20' },
  { id: '2', name: 'A2号开花室', temperature: 16.8, humidity: 72, trays: 120, totalBulbs: 72000, status: '现蕾期', startDate: '2026-05-25' },
  { id: '3', name: 'B1号开花室', temperature: 18.2, humidity: 78, trays: 100, totalBulbs: 60000, status: '采收期', startDate: '2026-05-15' },
  { id: '4', name: 'B2号开花室', temperature: 15.5, humidity: 70, trays: 100, totalBulbs: 60000, status: '催花期', startDate: '2026-06-01' },
  { id: '5', name: 'C1号开花室', temperature: 17.2, humidity: 74, trays: 80, totalBulbs: 48000, status: '开花期', startDate: '2026-05-28' },
  { id: '6', name: 'C2号开花室', temperature: 16.5, humidity: 71, trays: 80, totalBulbs: 48000, status: '催花期', startDate: '2026-06-05' },
];

export const trayRecords: TrayRecord[] = [
  { id: '1', roomId: '1', trayNo: 'A1-T001', bulbCount: 600, grade: '特级', shelfDate: '2026-05-20', expectedFlowerDate: '2026-06-10' },
  { id: '2', roomId: '1', trayNo: 'A1-T002', bulbCount: 600, grade: '特级', shelfDate: '2026-05-20', expectedFlowerDate: '2026-06-10' },
  { id: '3', roomId: '1', trayNo: 'A1-T003', bulbCount: 600, grade: '一级', shelfDate: '2026-05-20', expectedFlowerDate: '2026-06-12' },
  { id: '4', roomId: '2', trayNo: 'A2-T001', bulbCount: 600, grade: '一级', shelfDate: '2026-05-25', expectedFlowerDate: '2026-06-15' },
  { id: '5', roomId: '3', trayNo: 'B1-T001', bulbCount: 600, grade: '特级', shelfDate: '2026-05-15', expectedFlowerDate: '2026-06-05' },
  { id: '6', roomId: '3', trayNo: 'B1-T002', bulbCount: 600, grade: '二级', shelfDate: '2026-05-15', expectedFlowerDate: '2026-06-08' },
];

export const fieldBulbs: FieldBulb[] = [
  { id: '1', fieldNo: '大田A区-01', area: 5.2, bulbCount: 52000, motherBulbs: 36400, daughterBulbs: 13500, rottenBulbs: 1200, diseasedBulbs: 900, plantDate: '2026-03-15', status: '生长期', operator: '李师傅' },
  { id: '2', fieldNo: '大田A区-02', area: 4.8, bulbCount: 48000, motherBulbs: 33600, daughterBulbs: 12000, rottenBulbs: 1500, diseasedBulbs: 900, plantDate: '2026-03-16', status: '生长期', operator: '李师傅' },
  { id: '3', fieldNo: '大田B区-01', area: 6.0, bulbCount: 60000, motherBulbs: 42000, daughterBulbs: 16200, rottenBulbs: 1000, diseasedBulbs: 800, plantDate: '2026-03-18', status: '生长期', operator: '王师傅' },
  { id: '4', fieldNo: '大田B区-02', area: 5.5, bulbCount: 55000, motherBulbs: 38500, daughterBulbs: 14800, rottenBulbs: 1100, diseasedBulbs: 600, plantDate: '2026-03-20', status: '休眠期', operator: '王师傅' },
  { id: '5', fieldNo: '大田C区-01', area: 4.5, bulbCount: 45000, motherBulbs: 31500, daughterBulbs: 11800, rottenBulbs: 900, diseasedBulbs: 800, plantDate: '2026-03-22', status: '收获期', operator: '张师傅' },
];

export const pickRecords: PickRecord[] = [
  { id: '1', date: '2026-06-16', workerId: 'W001', workerName: '陈翠花', flowerCount: 8500, roomId: '1', startTime: '07:00', endTime: '11:30' },
  { id: '2', date: '2026-06-16', workerId: 'W002', workerName: '李秀英', flowerCount: 7800, roomId: '1', startTime: '07:00', endTime: '11:45' },
  { id: '3', date: '2026-06-16', workerId: 'W003', workerName: '王桂芳', flowerCount: 9200, roomId: '3', startTime: '07:15', endTime: '11:20' },
  { id: '4', date: '2026-06-16', workerId: 'W004', workerName: '张美丽', flowerCount: 6800, roomId: '5', startTime: '07:00', endTime: '12:00' },
  { id: '5', date: '2026-06-15', workerId: 'W001', workerName: '陈翠花', flowerCount: 8200, roomId: '1', startTime: '07:00', endTime: '11:35' },
  { id: '6', date: '2026-06-15', workerId: 'W002', workerName: '李秀英', flowerCount: 7500, roomId: '3', startTime: '07:05', endTime: '11:40' },
  { id: '7', date: '2026-06-15', workerId: 'W003', workerName: '王桂芳', flowerCount: 8900, roomId: '3', startTime: '07:10', endTime: '11:25' },
  { id: '8', date: '2026-06-14', workerId: 'W001', workerName: '陈翠花', flowerCount: 7900, roomId: '1', startTime: '07:00', endTime: '11:40' },
];

export const peelRecords: PeelRecord[] = [
  { id: '1', date: '2026-06-16', workerId: 'W005', workerName: '刘阿姨', flowerCount: 5000, stigmaWeight: 85.2, unitPrice: 0.8, amount: 4000 },
  { id: '2', date: '2026-06-16', workerId: 'W006', workerName: '赵阿姨', flowerCount: 4800, stigmaWeight: 82.5, unitPrice: 0.8, amount: 3840 },
  { id: '3', date: '2026-06-16', workerId: 'W007', workerName: '孙阿姨', flowerCount: 5200, stigmaWeight: 89.6, unitPrice: 0.8, amount: 4160 },
  { id: '4', date: '2026-06-15', workerId: 'W005', workerName: '刘阿姨', flowerCount: 4600, stigmaWeight: 78.3, unitPrice: 0.8, amount: 3680 },
  { id: '5', date: '2026-06-15', workerId: 'W006', workerName: '赵阿姨', flowerCount: 4500, stigmaWeight: 76.8, unitPrice: 0.8, amount: 3600 },
  { id: '6', date: '2026-06-14', workerId: 'W007', workerName: '孙阿姨', flowerCount: 4900, stigmaWeight: 83.1, unitPrice: 0.8, amount: 3920 },
];

export const dryingBatches: DryingBatch[] = [
  { id: '1', batchNo: 'DRY-20260616-001', wetWeight: 256.3, dryWeight: 42.7, dryingMethod: '阴干', temperature: 25, duration: 72, startDate: '2026-06-13', endDate: '2026-06-16', status: '已完成', operator: '技术员王' },
  { id: '2', batchNo: 'DRY-20260616-002', wetWeight: 312.8, dryWeight: 0, dryingMethod: '烘干', temperature: 40, duration: 12, startDate: '2026-06-16', endDate: '', status: '处理中', operator: '技术员李' },
  { id: '3', batchNo: 'DRY-20260615-001', wetWeight: 289.5, dryWeight: 48.3, dryingMethod: '阴干', temperature: 24, duration: 72, startDate: '2026-06-12', endDate: '2026-06-15', status: '已完成', operator: '技术员王' },
  { id: '4', batchNo: 'DRY-20260615-002', wetWeight: 198.6, dryWeight: 33.1, dryingMethod: '烘干', temperature: 42, duration: 10, startDate: '2026-06-15', endDate: '2026-06-15', status: '已完成', operator: '技术员李' },
  { id: '5', batchNo: 'DRY-20260616-003', wetWeight: 175.2, dryWeight: 0, dryingMethod: '阴干', temperature: 26, duration: 48, startDate: '2026-06-16', endDate: '', status: '处理中', operator: '技术员张' },
];

export const saffronGrades: SaffronGrade[] = [
  { id: '1', grade: '特级', batchId: '1', weight: 38.5, date: '2026-06-16', inspector: '质检员刘' },
  { id: '2', grade: '一级', batchId: '1', weight: 4.2, date: '2026-06-16', inspector: '质检员刘' },
  { id: '3', grade: '特级', batchId: '3', weight: 43.8, date: '2026-06-15', inspector: '质检员王' },
  { id: '4', grade: '一级', batchId: '3', weight: 4.5, date: '2026-06-15', inspector: '质检员王' },
  { id: '5', grade: '特级', batchId: '4', weight: 29.7, date: '2026-06-15', inspector: '质检员刘' },
  { id: '6', grade: '一级', batchId: '4', weight: 3.4, date: '2026-06-15', inspector: '质检员刘' },
];

export const rejuvenationTasks: RejuvenationTask[] = [
  {
    id: '1', batchNo: 'RJ-2026-001', bulbCount: 45000, startDate: '2026-05-01', status: '处理中', currentStage: 2,
    stages: [
      { name: '清洗消毒', description: '种球清洗与表面消毒处理', startDate: '2026-05-01', endDate: '2026-05-03', status: '已完成' },
      { name: '低温贮藏', description: '9-11℃低温贮藏30天', startDate: '2026-05-04', status: '处理中' },
      { name: '分级筛选', description: '按大小分级、剔除病球', startDate: '', status: '待处理' },
      { name: '大田种植', description: '移栽至大田复壮', startDate: '', status: '待处理' },
    ]
  },
  {
    id: '2', batchNo: 'RJ-2026-002', bulbCount: 38000, startDate: '2026-05-15', status: '处理中', currentStage: 1,
    stages: [
      { name: '清洗消毒', description: '种球清洗与表面消毒处理', startDate: '2026-05-15', endDate: '2026-05-17', status: '已完成' },
      { name: '低温贮藏', description: '9-11℃低温贮藏30天', startDate: '2026-05-18', status: '处理中' },
      { name: '分级筛选', description: '按大小分级、剔除病球', startDate: '', status: '待处理' },
      { name: '大田种植', description: '移栽至大田复壮', startDate: '', status: '待处理' },
    ]
  },
  {
    id: '3', batchNo: 'RJ-2026-003', bulbCount: 52000, startDate: '2026-04-10', status: '已完成', currentStage: 4,
    stages: [
      { name: '清洗消毒', description: '种球清洗与表面消毒处理', startDate: '2026-04-10', endDate: '2026-04-12', status: '已完成' },
      { name: '低温贮藏', description: '9-11℃低温贮藏30天', startDate: '2026-04-13', endDate: '2026-05-13', status: '已完成' },
      { name: '分级筛选', description: '按大小分级、剔除病球', startDate: '2026-05-14', endDate: '2026-05-16', status: '已完成' },
      { name: '大田种植', description: '移栽至大田复壮', startDate: '2026-05-17', endDate: '2026-05-20', status: '已完成' },
    ]
  },
];

export const pieceWorks: PieceWork[] = [
  { id: '1', workerId: 'W001', workerName: '陈翠花', date: '2026-06-16', type: '采摘', quantity: 8500, unit: '朵', unitPrice: 0.15, amount: 1275, status: '待结算' },
  { id: '2', workerId: 'W002', workerName: '李秀英', date: '2026-06-16', type: '采摘', quantity: 7800, unit: '朵', unitPrice: 0.15, amount: 1170, status: '待结算' },
  { id: '3', workerId: 'W003', workerName: '王桂芳', date: '2026-06-16', type: '采摘', quantity: 9200, unit: '朵', unitPrice: 0.15, amount: 1380, status: '待结算' },
  { id: '4', workerId: 'W004', workerName: '张美丽', date: '2026-06-16', type: '采摘', quantity: 6800, unit: '朵', unitPrice: 0.15, amount: 1020, status: '待结算' },
  { id: '5', workerId: 'W005', workerName: '刘阿姨', date: '2026-06-16', type: '剥丝', quantity: 5000, unit: '朵', unitPrice: 0.8, amount: 4000, status: '待结算' },
  { id: '6', workerId: 'W006', workerName: '赵阿姨', date: '2026-06-16', type: '剥丝', quantity: 4800, unit: '朵', unitPrice: 0.8, amount: 3840, status: '待结算' },
  { id: '7', workerId: 'W007', workerName: '孙阿姨', date: '2026-06-16', type: '剥丝', quantity: 5200, unit: '朵', unitPrice: 0.8, amount: 4160, status: '待结算' },
  { id: '8', workerId: 'W001', workerName: '陈翠花', date: '2026-06-15', type: '采摘', quantity: 8200, unit: '朵', unitPrice: 0.15, amount: 1230, status: '已结算' },
  { id: '9', workerId: 'W002', workerName: '李秀英', date: '2026-06-15', type: '采摘', quantity: 7500, unit: '朵', unitPrice: 0.15, amount: 1125, status: '已结算' },
  { id: '10', workerId: 'W003', workerName: '王桂芳', date: '2026-06-15', type: '采摘', quantity: 8900, unit: '朵', unitPrice: 0.15, amount: 1335, status: '已结算' },
];

export const salesOrders: SalesOrder[] = [
  { id: '1', orderNo: 'ORD-20260616-001', customer: '同仁堂药业', grade: '特级', weight: 500, unitPrice: 68, totalAmount: 34000, orderDate: '2026-06-16', status: '待发货', paymentStatus: '已付款' },
  { id: '2', orderNo: 'ORD-20260616-002', customer: '康美中药', grade: '特级', weight: 300, unitPrice: 68, totalAmount: 20400, orderDate: '2026-06-16', status: '待发货', paymentStatus: '待付款' },
  { id: '3', orderNo: 'ORD-20260615-001', customer: '云南白药', grade: '特级', weight: 800, unitPrice: 68, totalAmount: 54400, orderDate: '2026-06-15', status: '已发货', paymentStatus: '已付款' },
  { id: '4', orderNo: 'ORD-20260615-002', customer: '华润三九', grade: '一级', weight: 1200, unitPrice: 45, totalAmount: 54000, orderDate: '2026-06-15', status: '已发货', paymentStatus: '已付款' },
  { id: '5', orderNo: 'ORD-20260614-001', customer: '广药集团', grade: '特级', weight: 600, unitPrice: 68, totalAmount: 40800, orderDate: '2026-06-14', status: '已完成', paymentStatus: '已付款' },
  { id: '6', orderNo: 'ORD-20260614-002', customer: '天士力医药', grade: '一级', weight: 500, unitPrice: 45, totalAmount: 22500, orderDate: '2026-06-14', status: '已完成', paymentStatus: '已付款' },
  { id: '7', orderNo: 'ORD-20260613-001', customer: '同仁堂药业', grade: '特级', weight: 400, unitPrice: 68, totalAmount: 27200, orderDate: '2026-06-13', status: '已完成', paymentStatus: '已付款' },
  { id: '8', orderNo: 'ORD-20260612-001', customer: '某养生会所', grade: '特级', weight: 50, unitPrice: 88, totalAmount: 4400, orderDate: '2026-06-12', status: '已取消', paymentStatus: '待付款' },
];

export const tasks: TaskItem[] = [
  { id: '1', title: 'A1开花室花朵采摘', description: '今日预计开花量约3.5万朵，需安排8名采摘工', priority: '高', status: '进行中', deadline: '2026-06-16 12:00', assignee: '张主管' },
  { id: '2', title: 'B1采收期花朵全部采完', description: 'B1室进入采收末期，今日需完成剩余采摘', priority: '高', status: '待处理', deadline: '2026-06-16 18:00', assignee: '李主管' },
  { id: '3', title: 'DRY-20260616-002烘干监控', description: '40℃烘干12小时，每2小时检查一次温度', priority: '中', status: '进行中', deadline: '2026-06-16 22:00', assignee: '技术员李' },
  { id: '4', title: 'C2号开花室温湿度调节', description: '现蕾期需调至温度15-17℃，湿度70-75%', priority: '中', status: '待处理', deadline: '2026-06-16 10:00', assignee: '技术员王' },
  { id: '5', title: '特级花丝分拣质检', description: '昨日烘干批次共81g需完成分级质检', priority: '高', status: '待处理', deadline: '2026-06-16 16:00', assignee: '质检员刘' },
  { id: '6', title: '大田A区-02中耕除草', description: '雨后田间杂草生长旺盛，需人工除草', priority: '低', status: '待处理', deadline: '2026-06-18 18:00', assignee: '李师傅' },
];

export const homeStats: StatItem[] = [
  { label: '今日采摘', value: '32300', unit: '朵', trend: 'up', trendValue: '+8.5%' },
  { label: '花丝产量', value: '257.3', unit: 'g', trend: 'up', trendValue: '+6.2%' },
  { label: '开花室', value: '6', unit: '间', trend: 'up', trendValue: '' },
  { label: '待处理订单', value: '2', unit: '单', trend: 'down', trendValue: '-1' },
];

export const plantingStats: StatItem[] = [
  { label: '在库种球', value: '242800', unit: '颗' },
  { label: '上架种球', value: '360000', unit: '颗' },
  { label: '大田种植', value: '260000', unit: '颗' },
  { label: '开花室使用', value: '6/8', unit: '间' },
];

export const processingStats: StatItem[] = [
  { label: '今日待剥', value: '48000', unit: '朵' },
  { label: '烘干中批次', value: '2', unit: '批' },
  { label: '特级花丝', value: '145.8', unit: 'g' },
  { label: '一级花丝', value: '34.2', unit: 'g' },
];

export const rejuvenationStats: StatItem[] = [
  { label: '复壮中批次', value: '2', unit: '批' },
  { label: '处理种球', value: '83000', unit: '颗' },
  { label: '已完成批次', value: '1', unit: '批' },
  { label: '大田复壮', value: '52000', unit: '颗' },
];

export const settlementStats: StatItem[] = [
  { label: '待结算金额', value: '16845', unit: '元' },
  { label: '本月销售额', value: '257700', unit: '元', trend: 'up', trendValue: '+12.3%' },
  { label: '待发货订单', value: '2', unit: '单' },
  { label: '未付款金额', value: '20400', unit: '元' },
];
