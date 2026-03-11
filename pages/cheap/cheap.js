/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-21 15:23:16
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-19 16:02:15
 */
// pages/cheap/cheap.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    cheapGoods:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    let that = this
    wx.cloud.callFunction({
      name: 'getCheapGoods',
      data:{
        count:(this.data.cheapGoods.length/10)
      }
    }).then((res)=>{
      that.setData({
        cheapGoods:res.result.data
      })
      //console.log(this.data.cheapGoods);
    })
  },

  
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {
    //console.log("触底了");
    let that = this
    wx.cloud.callFunction({
      name: 'getCheapGoods',
      data:{
        count:(this.data.cheapGoods.length/10)
      }
    }).then((res)=>{
      // let tmp=that.data.cheapGoods.push(res.result.data)
      // console.log(tmp);
      // that.setData({
      //   cheapGoods:that.data.cheapGoods.push(res.result.data)
      // })
   
      let tmp=res.result.data
      for(var i=0;i<tmp.length;i++)
      {
        this.data.cheapGoods.push(tmp[i])
      }
      this.setData({
        cheapGoods: this.data.cheapGoods
      })
      //console.log(this.data.cheapGoods);
      //console.log(res.result.data);
    })
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },
      //跳转到detail页面
      navigatorToDetail(e) {
        console.log("进行跳转");
        console.log(e.currentTarget.dataset.targetGoodsId);
        wx.navigateTo({
            url: '/pages/detail/detail?_id=' + e.currentTarget.dataset.targetGoodsId
        });
    },
})