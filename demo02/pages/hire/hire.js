/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-09-20 16:50:14
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-27 16:04:15
 */
Page({
    data: {
        goods:[],
        count:1,//进行了几次分页搜索
        finish:true//是否搜索完全部
    },
    onLoad: async function (options) {

        let that = this
        const db = wx.cloud.database()
        await db.collection('hire-goods').where({
            status:1
          })
          .skip((this.data.count-1)*10).limit(10)
          .get({
            success: function(res) {
              // res.data 是包含以上定义的两条记录的数组
              // console.log("+++++++++++++++++++++++++++",res)
              that.setData({
                  goods:res.data
              })
            }
          })

    },

    //触底加载
    async onReachBottom(){
        let that = this
        this.setData({
            count:that.data.count+1
        })
     
        const db = wx.cloud.database()
        await db.collection('hire-goods').where({
            status:1
          })
          .skip((this.data.count-1)*10).limit(10)
          .get({
            success: function(res) {
              // res.data 是包含以上定义的两条记录的数组
              let tmp=that.data.goods

              for(let i=0;i<res.data.length;i++)
              {
                  tmp.push(res.data[i])
              }

              // console.log(res)
              that.setData({
                  goods:tmp
              })

              if(res.data.length==0)
              {
                that.setData({
                    finish:true
                })
              }
              else{
                that.setData({
                  finish:false
              })
              }
            }
          })
    },

    //导航到超值租的商品发布页面
    toRelease(){
        wx.navigateTo({
            url: '../../pages/hire-release/hire-release'
        });
    },

    toMyRelease(){
      wx.navigateTo({
        url: '/pages/hire-user-issue/hire-user-issue'
    });
    },

     //跳转到detail页面
     navigatorToDetail(e) {
      // console.log("进行跳转");
      // console.log(e.currentTarget.dataset.targetGoodsId);
      wx.navigateTo({
          url: '/pages/hire-detail/hire-detail?_id=' + e.currentTarget.dataset.targetGoodsId
      });
  },
    
});
