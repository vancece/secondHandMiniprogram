/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-21 21:28:14
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-17 14:34:46
 */
// pages/footprint/footprint.js
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    footPrintsID:[],
    footPrintsGoods:[],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    //先获取走过的足迹的id
    let that = this
    wx.cloud.callFunction({
      name: 'getFootPrintsId',
    }).then((res)=>{
      that.setData({
        footPrintsID:res.result.data[0].footPrints
      })
      console.log(this.data.footPrintsID);
      //获取具体商品
      wx.cloud.callFunction({
        name: 'getFootPrintsGoods',
        data: {
          goodsId:that.data.footPrintsID
        }
      }).then((res)=>{
        // console.log(res);
        this.setData({
          footPrintsGoods:res.result.data
        })
        console.log(that.data.footPrintsGoods);
      })
    })


  },

   //跳转到detail页面
   navigatorToDetail(e) {
    //console.log("进行跳转");
    //console.log(e.currentTarget.dataset.targetGoodsId);
    wx.navigateTo({
        url: '/pages/detail/detail?_id=' + e.currentTarget.dataset.targetGoodsId
    });
}

})