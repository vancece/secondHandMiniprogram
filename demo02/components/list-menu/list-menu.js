/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-14 17:50:12
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-18 13:48:05
 */
const app = getApp();
Page({
  data: {
    StatusBar: app.globalData.StatusBar,
    CustomBar: app.globalData.CustomBar,
    iconList: [{
      id:0,
      icon: 'roundadd',
      color: 'red',
      badge: 0,
      name: '发布'
    }, {
      id:1,
      icon: 'sort',
      color: 'orange',
      badge: 0,
      name: '全部分类'
    }, {
      id:2,
      icon: 'comment',
      color: 'yellow',
      badge: 0,
      name: '讨论'
    }, {
      id:3,
      icon: 'shop',
      color: 'olive',
      badge: 0,
      name: '超值租'
    }, {
      id:4,
      icon: 'rank',
      color: 'cyan',
      badge: 0,
      name: '排行榜'
    }, {
      id:5,
      icon: 'goods',
      color: 'blue',
      badge: 0,
      name: '便宜好货'
    }, {
      id:6,
      icon: 'question',
      color: 'purple',
      badge: 0,
      name: '常见问题'
    }, {
      id:7,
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
  },
  navigatorTo(e){
    //console.log(e);
    //tabbar页面需要用reLaunch，其他页面可以用navigateTo
    switch(e.currentTarget.dataset.id)
    {
      case 0:{
        wx.navigateTo({
          url: '../../pages/release/index'
        });
        break;
      }
      case 1:{
        wx.reLaunch({
          url: '../../pages/sort/sort'
        });
        break;
      }
      case 2:{
        wx.navigateTo({
          url: 'test?id=1',
        })
        break;
      }
      case 3:{
        wx.navigateTo({
          url: '../../pages/hire/hire'
        });
        break;
      }
      case 4:{
        wx.navigateTo({
          url: '../../pages/rank/rank'
        });
        break;
      }
      case 5:{
        wx.navigateTo({
          url: '../../pages/cheap/cheap'
        });
        break;
      }
      case 6:{
        wx.navigateTo({
          url: '../../pages/question/index'
        });
        break;
      }
      case 7:{
        wx.reLaunch({
          url: '../../pages/user/user'
        });
        break;
      }
    }
  }
})