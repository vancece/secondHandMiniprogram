/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 11:55:02
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-27 11:23:06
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
    close:null,
    userData:{},
    today:null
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
     this.setData({
       userData:app.globalData.userData
     })
     app.globalData.indexChat = this
     //app.closeChat();
     //  //先获取全局变量的值
    this.setData({
      chat:JSON.parse(JSON.stringify(app.globalData.chatting))
    })


    //获取今天的时间
    //获取时间
    // const n = Date.now() + 8 * 3600000;
    // const date = new Date(n);
    // const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
    // const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
    // const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
    // const Y = date.getFullYear() + '年';
    // const M = (date.getMonth() + 1) + '月';
    // const D = date.getDate() + '日';

    // var tmp_time = Y + M + D;
    // this.setData({
    //   today:tmp_time
    // })
    //得到本地时间
    var d = new Date();

    //得到1970年一月一日到现在的秒数
    var local = d.getTime();

    //本地时间与GMT时间的时间偏移差
    var offset = d.getTimezoneOffset() * 60000;

    //获取本地时区，判断如果是负的则相加得到格林尼治时间，正的则相减
    var localUtc = new Date().getTimezoneOffset() /60;
    //得到现在的格林尼治时间
    var utcTime ;
    if(localUtc>0){
        utcTime = local - offset;
    }else{
        utcTime = local + offset;
    }

    //得到时区的绝对值
    var localTime = utcTime + 3600000 * Math.abs(localUtc);

   var nd = new Date(localTime);
   let YY = nd.getFullYear() + '年';
   let MM = nd.getMonth() + 1 + '月';
   let dd = nd.getDate() + '日';
   let hh = nd.getHours() + ':';
   let mm = nd.getMinutes() + ':';
   let ss = nd.getSeconds();
   // console.log(YY + MM + dd + hh + mm + ss);
   this.setData({
    today:YY + MM + dd
})
    // console.log(this.data.today);
  },

  onShow(){
    this.setData({
        chat:JSON.parse(JSON.stringify(app.globalData.chatting))
      })
      app.globalData.indexChat = this

      // console.log("123123123",this.data.chat);

       //如果全部都点击了，说明全部已读，取消红点
  var flag=0;
  for(let i=0;i<app.globalData.chatting.length;i++)
  {
    if(app.globalData.chatting[i].isRead == false)//说明有未读信息
    {
      flag=1;
    }
  }
  if(flag!=1)//说明全部已读
  {
    wx.hideTabBarRedDot({
      index:3,
    })
  }
},

 
//  onShow(){
//  //先获取全局变量的值
//     this.setData({
//       chat:JSON.parse(JSON.stringify(app.globalData.chatting))
//     })

//     //关闭全局监听
//     //app.closeChat();

//     let that=this;
//     //在本页面监听
//     const db = wx.cloud.database()
//     const watcher = db.collection('chat')
//     .where({
//       receiver: app.globalData.userData.openid, // 填入当前用户 openid
//       isRead:false
//     })
//     .watch({
//       onChange: function(snapshot) {
//         if(snapshot.type != 'init'){
//             //查询到的数据插入到全局的chatting
//             console.log('snapshotchat', snapshot)
//             let flag=0;//查询是否存在该对象
//             for(var i=0;i< that.data.chat.length;i++)
//             {
//                 if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
//                 {
//                     flag=1;
//                     break;
//                 }
//             }
//             if(flag==0){
//                 //不存在就创建该对象
//                 const db = wx.cloud.database()
//                  db.collection('user').where({
//                   openid:snapshot.docChanges[0].doc.sender
//                 }).get().then(res => {
//                   console.log(res.data)
//                   let tmp={
//                     openid:snapshot.docChanges[0].doc.sender,
//                     username:res.data[0].username,
//                     imageUrl:res.data[0].imageUrl,
//                     isRead:false,
//                     chat:[]
//                 }
//                 that.data.chat.push(tmp)
//                 that.setData({
//                   chat:that.data.chat
//                 })

//                   //把接收到的消息放进全局的聊天变量中
//                   for(var i=0;i<that.data.chat.length;i++)
//                   {
//                       if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
//                       {
//                         console.log("chat.js插入一条");
//                         that.data.chat[i].chat.push(snapshot.docChanges[0].doc)
//                         let UpdateIsRead = "chat["+i+"].isRead";
//                         that.setData({
//                           [UpdateIsRead]:false
//                         })
//                         that.setData({
//                           chat:that.data.chat
//                         })
//                         break;
//                       }
//                   }

//                 })

             
//             }else{
        
//             //把接收到的消息放进全局的聊天变量中
//             for(var i=0;i<that.data.chat.length;i++)
//             {
//                 if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
//                 {
//                   console.log("chat.js插入一条");
//                   that.data.chat[i].chat.push(snapshot.docChanges[0].doc)
//                   let UpdateIsRead = "chat["+i+"].isRead";
//                   that.setData({
//                      [UpdateIsRead]:false
//                   })
//                   that.setData({
//                     chat:that.data.chat
//                   })
//                   break;
//                 }
//             }
//           }
//          }

//       },
//       onError: function(err) {
//         console.error('the watch closed because of error', err)
//       }
//     })
    

//     this.setData({
//       close:watcher
//     })
//   },


  //隐藏页面时
  onHide(){
    app.globalData.indexChat = ""
  
  },

  updateData(){
      this.setData({
      chat:JSON.parse(JSON.stringify(app.globalData.chatting))
    })
    // console.log("updatedata");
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
    // console.log(this.data.chat);
},

show1(){
  // console.log(app.globalData.chatting);
  //console.log(app.globalData.userData);
  this.updateData()
  //console.log(app.globalData.indexChat);
},

test(){
  // console.log(this.data.chat);
},

navigateTo(e){

  // console.log(e);
  let that = this
  for(let i=0;i<app.globalData.chatting.length;i++)
  {
    if(e.currentTarget.dataset.set == app.globalData.chatting[i].openid)//说明有未读信息
    {
      // let isRead = "chat["+i+"].isRead";
      // console.log(isRead);
      // this.setData({
      //   [isRead]:true,
      // })
      app.globalData.chatting[i].isRead=true
    }
  }

  //如果全部都点击了，说明全部已读，取消红点
  var flag=0;
  for(let i=0;i<app.globalData.chatting.length;i++)
  {
    if(app.globalData.chatting[i].isRead == false)//说明有未读信息
    {
      flag=1;
    }
  }
  if(flag!=1)//说明全部已读
  {
    wx.hideTabBarRedDot({
      index:3,
    })
  }



  //console.log(e.currentTarget.dataset.set);
  let tmp={
    ownerWxid:e.currentTarget.dataset.set
  }
  let goodsData=JSON.stringify(tmp);
  // console.log(goodsData);
  wx.navigateTo({
    url: '../../pages/chatting/index?goodsData='+goodsData
});
},

//置顶
toTop(e)
{
  // console.log(e);
  for(let i=0;i<app.globalData.chatting.length;i++)
  {
    if(e.target.dataset.openid==app.globalData.chatting[i].openid)
    {
      app.globalData.chatting.splice(i, 1);
      break;
    }
  }
  app.globalData.chatting.unshift(e.target.dataset.set);
   this.setData({
    chat:JSON.parse(JSON.stringify(app.globalData.chatting))
  })
},

//删除该聊天
delete(e){
  // console.log("delete");
  for(let i=0;i<app.globalData.chatting.length;i++)
  {
    if(e.target.dataset.set==app.globalData.chatting[i].openid)
    {
      app.globalData.chatting.splice(i, 1);
      break;
    }
  }
  this.setData({
    chat:JSON.parse(JSON.stringify(app.globalData.chatting))
  })
},

})
