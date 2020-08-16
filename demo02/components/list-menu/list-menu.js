/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-14 17:50:12
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-16 21:21:15
 */
const app = getApp();
Page({
  data: {
    StatusBar: app.globalData.StatusBar,
    CustomBar: app.globalData.CustomBar,
    iconList: [{
      icon: 'roundadd',
      color: 'red',
      badge: 0,
      name: '发布'
    }, {
      icon: 'sort',
      color: 'orange',
      badge: 0,
      name: '全部分类'
    }, {
      icon: 'comment',
      color: 'yellow',
      badge: 0,
      name: '讨论'
    }, {
      icon: 'shop',
      color: 'olive',
      badge: 0,
      name: '超值租'
    }, {
      icon: 'rank',
      color: 'cyan',
      badge: 0,
      name: '排行榜'
    }, {
      icon: 'goods',
      color: 'blue',
      badge: 0,
      name: '便宜好货'
    }, {
      icon: 'question',
      color: 'purple',
      badge: 0,
      name: '常见问题'
    }, {
      icon: 'people',
      color: 'mauve',
      badge: 0,
      name: '联系客服'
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