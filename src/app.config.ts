export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/planting/index',
    'pages/processing/index',
    'pages/rejuvenation/index',
    'pages/settlement/index',
    'pages/bulb-grading/index',
    'pages/indoor-flowering/index',
    'pages/field-bulb/index',
    'pages/flower-picking/index',
    'pages/drying-grading/index',
    'pages/rejuvenation-detail/index',
    'pages/sales-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#8B2252',
    navigationBarTitleText: '藏红花种植基地',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#8B2252',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '工作台'
      },
      {
        pagePath: 'pages/planting/index',
        text: '种植管理'
      },
      {
        pagePath: 'pages/processing/index',
        text: '采烘管理'
      },
      {
        pagePath: 'pages/rejuvenation/index',
        text: '种球复壮'
      },
      {
        pagePath: 'pages/settlement/index',
        text: '结算中心'
      }
    ]
  }
})
