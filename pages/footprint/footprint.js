/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-21 21:28:14
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-23 22:13:46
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
    count:1,
    times:0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.setNavigationBarTitle({
      title: '我的足迹'
    })

    this.showLoadingModal();
    
    //先获取走过的足迹的id
    let that = this
    wx.cloud.callFunction({
      name: 'getFootPrintsId',
    }).then((res)=>{
      that.setData({
        footPrintsID:res.result.data[0].footPrints,
        times:Math.ceil(res.result.data[0].footPrints.length/10)
      })
      // console.log(this.data.footPrintsID);
      //获取具体商品
      wx.cloud.callFunction({
        name: 'getFootPrintsGoods',
        data: {
          goodsId:that.data.footPrintsID.slice(0,10)
        }
      }).then((res)=>{
         // console.log(res);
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
           footPrintsGoods:tmp
          //footPrintsGoods:res1
        })
        // console.log(that.data.footPrintsGoods);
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
},

//触底查询
onReachBottom(){
  let that = this
  //先去掉上一次查询的10个
    this.data.footPrintsID.splice(0,10)
  //判断生下是否大于10个
  if(this.data.footPrintsID.length>10)
  {
      //获取具体商品
      wx.cloud.callFunction({
        name: 'getFootPrintsGoods',
        data: {
          goodsId:that.data.footPrintsID.slice(0,10)
        }
      }).then((res)=>{
        let tmp= that.data.footPrintsGoods;
        for(var i=0;i<res.result.length;i++)
        {
          if(res.result[i]!=null)
          {
            tmp.push(res.result[i])
          }
        }

        this.setData({
            footPrintsGoods:tmp
        })
   
      })
  }
  else if(this.data.footPrintsID.length>0){
    //获取具体商品
    wx.cloud.callFunction({
      name: 'getFootPrintsGoods',
      data: {
        goodsId:that.data.footPrintsID.slice(0,10)
      }
    }).then((res)=>{
      let tmp= that.data.footPrintsGoods;
      for(var i=0;i<res.result.length;i++)
      {
        if(res.result[i]!=null)
        {
          tmp.push(res.result[i])
        }
      }

      this.setData({
          footPrintsGoods:tmp
      })
 
    })
  }else{
    //等于0查询完毕
    this.setData({
      count:that.data.times
    })
  }
}

})
