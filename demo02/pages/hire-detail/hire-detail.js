/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-10-24 16:36:34
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-25 14:13:42
 */
// pages/hire-detail/hire-detail.js
const app = getApp();
Page({
  data: {
      
        //显示的模态框的名字，用来控制是否显示模态框
        modalName: '',
        goodsData: {},
        ownerUserData: {},
         //展示图片的列表
         swiperList: [],
         //动画
         animation: '',
         //控制图片展示栏是否显示
         photoDisplayExit: true,
   
},
async onLoad(option)  {
   
    let that = this
   console.log(option._id);
   //查询该物品信息
   const db = wx.cloud.database()
   await db.collection('hire-goods').where({
       _id:option._id
     })
     .get({
       success: function(res) {
         that.setData({
             goodsData:res.data[0],
             swiperList:res.data[0].picturesUrl
         })
         console.log(that.data.goodsData);
          db.collection('user').where({
            openid:res.data[0].ownerWxid
         })
         .get({
             success:function(res){
                 that.setData({
                    ownerUserData:res.data[0]
                 })
                 console.log(that.data.ownerUserData);
             }
         })
       }
     })
    

},

 //点击分享
 onShareAppMessage: function () {
    let tmpTitle=this.data.goodsData.title
    let tmpImageUrl=this.data.goodsData.picturesUrl[0]
    return {
      title: tmpTitle,
      //path: '/pages/pregnantClass/detail/index?id='+id,    //分享的页面所需要的id
      imageUrl: tmpImageUrl   //分享界面的图片
    }
  },

//测试拉起订阅
subscribe(){
    wx.requestSubscribeMessage({
        tmplIds: ['kCAVFpTBTw6B2r2dm8Hx6JEDr1jGOD5meJqOIhLR8ew'],
        success (res) { 
            console.log(res);
        }
        })
},

//测试发送订阅
subscribeSend(){

    wx.cloud.callFunction({
        name: 'loadMessage',
        data: {
            status: 3,
            toUser: app.globalData.userData.openid,//消息的接收人的openid（即卖家）
            goodsTitle:"填入商品标题",
            remark:"填入备注信息"//暂时用别人的模板，等自己模板审核
        }
        }).then(console.log)

},

    //我想要按钮被按下
    iWantIt() {
    this.showModal1();
},


    //开启模块框1
    showModal1() {
        this.setData({
            modalName: 'modal1'
        })
    },

    //{
    // 模态框1处理部分
    //隐藏所有的模态框
    hideModal() {
        this.setData({
            modalName: ''
        })
    },

    goToChat() {
        //let goodsData=JSON.stringify(this.data.goodsData);
        let tmp = {
            ownerWxid: this.data.goodsData.ownerWxid
        }
        let goodsData = JSON.stringify(tmp);
        wx.navigateTo({
            url: '../../pages/chatting/index?goodsData=' + goodsData
        });
        this.hideModal();
    },

    createOrder() {
        let goodsData = JSON.stringify(this.data.goodsData);
        console.log(goodsData);
        wx.navigateTo({
            url: '/pages/hire-order/hire-order?goodsData=' + goodsData
        });
        this.hideModal();
    }
})