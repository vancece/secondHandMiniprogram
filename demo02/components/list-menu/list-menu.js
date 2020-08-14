const app = getApp();
Page({
  data: {
    StatusBar: app.globalData.StatusBar,
    CustomBar: app.globalData.CustomBar,
    iconList: [{
      icon: 'game',
      color: 'red',
      badge: 120,
      name: '游戏外设'
    }, {
      icon: 'mobile',
      color: 'orange',
      badge: 1,
      name: '二手手机'
    }, {
      icon: 'clothes',
      color: 'yellow',
      badge: 0,
      name: '服装箱包'
    }, {
      icon: 'taxi',
      color: 'olive',
      badge: 22,
      name: '交通工具'
    }, {
      icon: 'ticket',
      color: 'cyan',
      badge: 0,
      name: '票券转让'
    }, {
      icon: 'camerarotate',
      color: 'blue',
      badge: 0,
      name: '数码产品'
    }, {
      icon: 'shopfill',
      color: 'purple',
      badge: 0,
      name: '二手电器'
    }, {
      icon: 'questionfill',
      color: 'mauve',
      badge: 0,
      name: '帮助'
    }, {
      icon: 'commandfill',
      color: 'purple',
      badge: 0,
      name: '问答'
    }, {
      icon: 'brandfill',
      color: 'mauve',
      badge: 0,
      name: '版权'
    }],
    gridCol:4,
    skin: false
  }
})