/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-21 21:28:14
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-11 12:30:38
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
    wx.setNavigationBarTitle({
      title: '足迹'
    })

    this.showLoadingModal();
    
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
         console.log(res);
        //let res1=res.result.data.reverse();

        let tmp=[];
        for(var i=0;i<res.result.length;i++)
        {
          if(res.result[i]!=null)
          {
            tmp.push(res.result[i])
          }
        }

        this.setData({
           footPrintsGoods:tmp.reverse()
          //footPrintsGoods:res1
        })
        console.log(that.data.footPrintsGoods);
        this.hideLoadingModal();
      })
    })

    // wx.cloud.callFunction({
    //   name: 'getFootPrintsGoods',
    // }).then((res)=>{
    //   that.setData({
    //     footPrintsGoods:res.result.data.reverse()
    //   })
    //   console.log(this.data.footPrintsGoods);
    //   //获取具体商品
    // })


  },

   //跳转到detail页面
   navigatorToDetail(e) {
    //console.log("进行跳转");
    //console.log(e.currentTarget.dataset.targetGoodsId);
    wx.navigateTo({
        url: '/pages/detail/detail?_id=' + e.currentTarget.dataset.targetGoodsId
    });
},

   //显示loading-modal
   showLoadingModal() {
    this.selectComponent("#modal-loading").showLoadingModal();
},
//隐藏loading-modal
hideLoadingModal() {
    this.selectComponent("#modal-loading").hideLoadingModal();
}

})
