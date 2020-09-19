/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 11:55:02
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-20 00:34:14
 */
// pages/chat/index.js
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    chat:[],
    temp: 1,
    close:null
  },

  // observers: {
  //   'app.globalData.chatting': function(params) {
  //     // 在 numberA 或者 numberB 被设置时，执行这个函数
  //     console.log(params);
  //     this.setData({
  //       chat: params
  //     })
  //   }
  // },

  /**
   * 生命周期函数--监听页面加载
   */
   onLoad: function (options) {
    //  //先获取全局变量的值
    // this.setData({
    //   chat:JSON.parse(JSON.stringify(app.globalData.chatting))
    // })
    // console.log(app.globalData.chatting);
    // console.log(this.data.chat);

    // let that=this;
    // //在本页面监听
    // const db = wx.cloud.database()
    // const watcher = db.collection('chat')
    // .where({
    //   receiver: app.globalData.userData.openid // 填入当前用户 openid
    // })
    // .watch({
    //   onChange: function(snapshot) {
    //     console.log('snapshot', snapshot)
    //     // console.log(snapshot.docChanges[0].doc);
    //     if(snapshot.type != 'init'){
    //         //查询到的数据插入到全局的chatting
    //         let flag=0;//查询是否存在该对象
    //         for(var i=0;i< that.data.chat.length;i++)
    //         {
    //             if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
    //             {
    //                 flag=1;
    //                 break;
    //             }
    //         }
    //         if(flag==0){
    //             //不存在就创建该对象
    //             let tmp={
    //                 openid:snapshot.docChanges[0].doc.sender,
    //                 chat:[]
    //             }
                
    //             that.setData({
    //               chat:that.data.chat.push(tmp)
    //             })
    //         }
        
    //         //把接收到的消息放进全局的聊天变量中
    //         for(var i=0;i<that.data.chat.length;i++)
    //         {
    //             if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
    //             {
    //               //that.data.chat[i].chat.push(snapshot.docChanges[0].doc)
    //               that.setData({
    //                 chat:that.data.chat[i].chat.push(snapshot.docChanges[0].doc)
    //               })
    //               break;
    //             }
    //         }
    //      }

    //   },
    //   onError: function(err) {
    //     console.error('the watch closed because of error', err)
    //   }
    // })
  },
 
  onShow(){
 //先获取全局变量的值
    this.setData({
      chat:JSON.parse(JSON.stringify(app.globalData.chatting))
    })
    console.log(app.globalData.chatting);
    console.log(this.data.chat);


    let that=this;
    //在本页面监听
    const db = wx.cloud.database()
    const watcher = db.collection('chat')
    .where({
      receiver: app.globalData.userData.openid // 填入当前用户 openid
    })
    .watch({
      onChange: function(snapshot) {
        console.log('snapshot111', snapshot)
        // console.log(snapshot.docChanges[0].doc);
        if(snapshot.type != 'init'){
            //查询到的数据插入到全局的chatting
            let flag=0;//查询是否存在该对象
            for(var i=0;i< that.data.chat.length;i++)
            {
                if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
                {
                    flag=1;
                    break;
                }
            }
            if(flag==0){
                //不存在就创建该对象
                let tmp={
                    openid:snapshot.docChanges[0].doc.sender,
                    chat:[]
                }
                that.data.chat.push(tmp)
                that.setData({
                  chat:that.data.chat
                })
            }
        
            //把接收到的消息放进全局的聊天变量中
            for(var i=0;i<that.data.chat.length;i++)
            {
                if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
                {
                  that.data.chat[i].chat.push(snapshot.docChanges[0].doc)
                  that.setData({
                    chat:that.data.chat
                  })
                  break;
                }
            }
         }

      },
      onError: function(err) {
        console.error('the watch closed because of error', err)
      }
    })
    

    this.setData({
      close:watcher
    })
  },


  //隐藏页面时
  onHide(){
    this.data.close.close();
  },


  // ListTouch触摸开始
  ListTouchStart(e) {
    this.setData({
      ListTouchStart: e.touches[0].pageX
    })
  },

  // ListTouch计算方向
  ListTouchMove(e) {
    this.setData({
      ListTouchDirection: e.touches[0].pageX - this.data.ListTouchStart > 0 ? 'right' : 'left'
    })
  },

  // ListTouch计算滚动
  ListTouchEnd(e) {
    if (this.data.ListTouchDirection =='left'){
      this.setData({
        modalName: e.currentTarget.dataset.target
      })
    } else {
      this.setData({
        modalName: null
      })
    }
    this.setData({
      ListTouchDirection: null
    })
  },
  show(){
    const app = getApp();
    app.globalData.test="second"
    console.log(app.globalData.chatting);
    console.log(this.data.chat);
},

test(){
  console.log(this.data.chat);
},

navigateTo(e){
  //console.log(e.currentTarget.dataset.set);
  let tmp={
    ownerWxid:e.currentTarget.dataset.set
  }
  let goodsData=JSON.stringify(tmp);
  wx.navigateTo({
    url: '../../pages/chatting/index?goodsData='+goodsData
});
}
})